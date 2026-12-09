// template.marko
_shells({ a: "a !a2; D lD ;<a href=/next> </a><p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let msg = input.msg;
	const $sendFn = _resume_scoped(function() {
		msg = "";
	}, "a0", $scope0_id);
	let [send, pending] = _action($scope0_id, "a1");
	_html(`<a href=/next>${_text_mark($scope0_id, "b", pending ? "sending" : "send", 1, 0, 0)}</a>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "c", msg)}</p>`);
	_script($scope0_id, "a2");
	_patch_write($scope0_id, "wi", $sendFn, 1);
	_patch_write($scope0_id, "wk", send, 1);
	_patch_let($scope0_id, "a3", msg, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		g: msg,
		i: $sendFn,
		k: send
	});
}, 1);
