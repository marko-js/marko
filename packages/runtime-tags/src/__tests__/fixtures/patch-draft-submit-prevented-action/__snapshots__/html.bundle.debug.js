// template.marko
const $template = "<form method=POST action=/send><input name=msg></form><p> </p><a href=/x>link</a>";
const $walks = " D lD l b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; D lD l ;<form method=POST action=/send><input name=msg></form><p> </p><a href=/x>link</a>" });
function $sendFn2() {
	return new Promise((resolve) => {
		globalThis.settle = resolve;
	});
}
_resume("__tests__/template.marko_0/sendFn2", $sendFn2);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let msg = input.msg;
	const $sendFn = $sendFn2;
	let [send] = _action($scope0_id, "__tests__/template.marko_0_$pattern#10/action");
	_html(`<form method=POST action=/send><input${_attr_input_value($scope0_id, "#input/1", msg, _resume_scoped((_new_msg) => msg = _new_msg, "__tests__/template.marko_0/valueChange", $scope0_id))} name=msg>${_el_mark($scope0_id, "#input/1")}</form>${_el_mark($scope0_id, "#form/0")}<p>${_text_mark($scope0_id, "#text/2", msg)}</p><a href=/x>link</a>${_el_mark($scope0_id, "#a/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_write($scope0_id, "PatchWrite:$sendFn", $sendFn, 1);
	_patch_write($scope0_id, "PatchWrite:send", send, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_msg#7/fill", msg, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		msg,
		$sendFn,
		send
	}, "__tests__/template.marko", 0, {
		msg: "1:8",
		$sendFn: 0,
		send: "2:10",
		"ControlledHandler:#input/1": ["valueChange"]
	});
}, 1);
