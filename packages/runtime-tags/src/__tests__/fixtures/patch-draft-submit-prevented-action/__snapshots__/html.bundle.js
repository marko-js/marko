// template.marko
_shells({ a: "a !a3; D lD l ;<form method=POST action=/send><input name=msg></form><p> </p><a href=/x>link</a>" });
function $sendFn2() {
	return new Promise((resolve) => {
		globalThis.settle = resolve;
	});
}
_resume("a0", $sendFn2);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let msg = input.msg;
	const $sendFn = $sendFn2;
	let [send] = _action($scope0_id, "a2");
	_html(`<form method=POST action=/send><input${_attr_input_value($scope0_id, "b", msg, _resume_scoped((_new_msg) => msg = _new_msg, "a1", $scope0_id))} name=msg>${_el_mark($scope0_id, "b")}</form>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "c", msg)}</p><a href=/x>link</a>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a3");
	_patch_write($scope0_id, "wj", $sendFn, 1);
	_patch_write($scope0_id, "wl", send, 1);
	_patch_let($scope0_id, "a4", msg, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		h: msg,
		j: $sendFn,
		l: send
	});
}, 1);
