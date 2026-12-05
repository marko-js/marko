// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_flash_issues_msg = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let msg = input.flash?.values?.msg ?? "";
	const $sendFn = _resume_scoped(function() {
		msg = "";
	}, "a0", $scope0_id);
	let [send, pending] = _action($scope0_id, "a2");
	_html(`<form method=POST action=/chat><input${_attr_input_value($scope0_id, "b", msg, _resume_scoped((_new_msg) => msg = _new_msg, "a1", $scope0_id))} name=msg>${_el_mark($scope0_id, "b")}<button${_attr("disabled", pending)}>Send</button>${_el_mark($scope0_id, "c")}`);
	_if(() => {
		if (input.flash?.issues?.msg) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "a", input.flash.issues.msg, $wg__input_flash_issues_msg)}</p>`);
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "d", $wg__input_flash_issues_msg, $wg__input_flash_issues_msg, 0, 0, 1);
	_html(`</form>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a3");
	_script($scope0_id, "a4");
	_scope($scope0_id, {
		l: msg,
		n: $sendFn,
		p: send
	});
}, 1);
