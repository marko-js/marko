// template.marko
_shells({
	a: "a !a5 a6; D b b%;<form method=POST action=/chat><input name=msg><button>Send</button><!></form>",
	a4: "a4;D ;<p> </p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_flash_issues_msg = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let msg = input.flash?.values?.msg ?? "";
	const $sendFn = _resume_scoped(function() {
		msg = "";
	}, "a0", $scope0_id);
	let [send, pending] = _action($scope0_id, "a2");
	_html(`<form method=POST action=/chat><input${_attr_input_value($scope0_id, "b", msg, _resume_scoped((_new_msg) => msg = _new_msg, "a1", $scope0_id))} name=msg>${_el_mark($scope0_id, "b")}<button${_attr("disabled", pending, $scope0_id, "c", 0, 0)}>Send</button>${_el_mark($scope0_id, "c")}`);
	_if(() => {
		if (input.flash?.issues?.msg) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "a", input.flash.issues.msg, $wg__input_flash_issues_msg, $scope0_reason, 1)}</p>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a3");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "d", 1, $wg__input_flash_issues_msg, 1, 0, 0, ["a4"], $scope0_reason, 1);
	_html(`</form>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a5");
	_script($scope0_id, "a6");
	_patch_write($scope0_id, "wn", $sendFn, 1);
	_patch_write($scope0_id, "wp", send, 1);
	_patch_let($scope0_id, "a7", msg, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		l: msg,
		n: $sendFn,
		p: send
	});
}, 1);
