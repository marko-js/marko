// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a5: "a5 !a2; D lD ;<a href=/next> </a><p> </p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_msg = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let msg = input.msg;
			const $sendFn = _resume_scoped(function() {
				msg = "";
			}, "a0", $scope1_id);
			let [send, pending] = _action($scope1_id, "a1");
			_html(`<a href=/next>${_text_mark($scope1_id, "b", pending ? "sending" : "send", 1, 0, 0)}</a>${_el_mark($scope1_id, "a")}<p>${_text_mark($scope1_id, "c", msg)}</p>`);
			_script($scope1_id, "a2");
			_patch_write($scope1_id, "wf", $sendFn, 1);
			_patch_write($scope1_id, "wh", send, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a3");
			_patch_let($scope1_id, "a4", msg, 1, $scope0_reason, 1);
			_scope($scope1_id, {
				d: msg,
				f: $sendFn,
				h: send,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a5"], $scope0_reason, 0);
	$fg__input_msg && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a3", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.msg }) || $fg__input_msg && $ui__input_show && _patch_write($scope0_id, "xe", input.msg, !_server_guard($scope0_reason, 1));
}, 1);
