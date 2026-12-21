// template.marko
const $template = "<button>load</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button>load</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_workspace = _filled_guard($scope0_reason, 0), $fg__input_active = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let sessions = null;
	const ws = input.workspace;
	const shown = ws ? sessions ?? ws.sessions : [];
	_html(`<button>load</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_of(input.active ? shown : shown.slice(0, 1), (s) => {
		const $scope1_id = _scope_id();
		_html(`<div>${_escape(s.id)}</div>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "5:2");
	}, "id", $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_render($scope0_id, "__tests__/template.marko/setup/sessions+ws#2", $fg__input_workspace && "ws");
	!_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_active+shown#3", $fg__input_active && "input_active");
	_patch_let($scope0_id, "__tests__/template.marko/fill/sessions#1", sessions);
	_scope($scope0_id, {
		input_active: input.active,
		sessions: _write_if($scope0_reason, 0) && sessions,
		ws,
		shown: _write_if($scope0_reason, 1) && shown
	}, "__tests__/template.marko", 0, {
		input_active: ["input.active"],
		sessions: "1:6",
		ws: "2:8",
		shown: "3:8"
	}) || ($fg__input_active && _patch_write($scope0_id, "PatchMarkedWrite:input_active", input.active, !_server_guard($scope0_reason, 1)), $fg__input_workspace && _patch_write($scope0_id, "PatchMarkedWrite:ws", ws, !_server_guard($scope0_reason, 0)));
}, 1);
