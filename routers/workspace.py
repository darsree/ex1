from fastapi import APIRouter, Depends, HTTPException
from app.core.auth import get_current_user
from app.core.database import db
import uuid

router = APIRouter(prefix="/workspaces", tags=["Workspaces"])


def get_member_role(workspace_id: str, user_id: str):
    """Returns the user's role in the workspace or None if not a member."""
    result = (
        db.table("workspace_members")
        .select("role")
        .eq("workspace_id", workspace_id)
        .eq("user_id", user_id)
        .maybe_single()
        .execute()
    )
    return result.data["role"] if result.data else None


def require_workspace_member(workspace_id: str, user_id: str):
    """Raises 403 if user is not a member of the workspace."""
    role = get_member_role(workspace_id, user_id)
    if not role:
        raise HTTPException(status_code=403, detail="You are not a member of this workspace")
    return role


def require_workspace_admin(workspace_id: str, user_id: str):
    """Raises 403 if user is not an admin of the workspace."""
    role = get_member_role(workspace_id, user_id)
    if role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return role


@router.post("", status_code=201)
async def create_workspace(body: dict, current_user: dict = Depends(get_current_user)):
    """Create a workspace. Creator automatically becomes admin."""
    name = body.get("name")
    if not name:
        raise HTTPException(status_code=400, detail="Workspace name is required")

    workspace_id = str(uuid.uuid4())

    # Create workspace
    workspace = db.table("workspaces").insert({
        "id": workspace_id,
        "name": name,
        "description": body.get("description", ""),
        "created_by": current_user["id"],
    }).execute()

    # Add creator as admin
    db.table("workspace_members").insert({
        "workspace_id": workspace_id,
        "user_id": current_user["id"],
        "role": "admin",
    }).execute()

    return workspace.data[0]


@router.get("/me")
async def get_my_workspaces(current_user: dict = Depends(get_current_user)):
    """List all workspaces the current user belongs to."""
    result = (
        db.table("workspace_members")
        .select("role, workspaces(*)")
        .eq("user_id", current_user["id"])
        .execute()
    )
    return result.data or []


@router.post("/{workspace_id}/members", status_code=201)
async def add_member(
    workspace_id: str,
    body: dict,
    current_user: dict = Depends(get_current_user)
):
    """Invite a member to the workspace. Admin only."""
    require_workspace_member(workspace_id, current_user["id"])
    require_workspace_admin(workspace_id, current_user["id"])

    user_id = body.get("user_id")
    role = body.get("role", "member")

    if not user_id:
        raise HTTPException(status_code=400, detail="user_id is required")
    if role not in ["admin", "member", "viewer"]:
        raise HTTPException(status_code=400, detail="Role must be admin, member, or viewer")

    # Check if already a member
    existing = get_member_role(workspace_id, user_id)
    if existing:
        raise HTTPException(status_code=400, detail="User is already a member")

    result = db.table("workspace_members").insert({
        "workspace_id": workspace_id,
        "user_id": user_id,
        "role": role,
    }).execute()

    return result.data[0]


@router.delete("/{workspace_id}/members/{user_id}", status_code=200)
async def remove_member(
    workspace_id: str,
    user_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Remove a member from the workspace. Admin only."""
    require_workspace_member(workspace_id, current_user["id"])
    require_workspace_admin(workspace_id, current_user["id"])

    # Prevent admin from removing themselves
    if user_id == current_user["id"]:
        raise HTTPException(status_code=400, detail="You cannot remove yourself from the workspace")

    db.table("workspace_members").delete().eq("workspace_id", workspace_id).eq("user_id", user_id).execute()

    return {"message": "Member removed successfully"}