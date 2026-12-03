// template.marko
_shells({ a: "a !; D lD ;<a href=/next> </a><p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let msg = input.msg;
	const $sendFn = _resume_scoped(function() {
		msg = "";
	}, "a0", $scope0_id);
	let send = _action($scope0_id, "a1");
	_html(`<a href=/next>${_text_mark($scope0_id, "b", send.pending ? "sending" : "send")}</a>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "c", msg)}</p>`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", msg, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		g: msg,
		i: $sendFn,
		j: send
	});
}, 1);
