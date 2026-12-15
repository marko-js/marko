// template.marko
const $template = "<main><!><button> </button></main>";
const $walks = "D%b D m";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_3*content",
	"__tests__/template.marko_1*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content,<span>ok</span>",
	"__tests__/template.marko_3*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_4*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, ";D%b D ;<main><!><button> </button></main>"],
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell;D ;<p> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_detail = _client_guard($scope0_reason, 0), $wg__input_detail = _write_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 1), $wi__input_detail = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_detail__closures = new Set();
	const $input_promise__closures = new Set();
	let count = 0;
	_html("<main>");
	_try($scope0_id, "#text/0", () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_await($scope3_id, "#text/0", input.promise, () => {
			const $scope4_id = _scope_id();
			_html("<span>ok</span>");
		}, 1, 0, 0, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_promise#0:6/subscribe", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), _client_guard($scope0_reason, 1) && "__tests__/template.marko_3_input_promise#0:6/subscribe", 0);
		$wi__input_promise && _resume_branch($scope3_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.detail) {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", input.detail, $wg__input_detail, $scope0_reason, 0)}</p>`);
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_detail#0:5/subscribe", $cg__input_detail);
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_detail__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"ClosureSignalIndex:input_detail/8": $wi__input_detail && 1
				}, "__tests__/template.marko", "8:8"), $cg__input_detail && "__tests__/template.marko_2_input_detail#0:5/subscribe", $wg__input_detail);
				$wg__input_detail || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_detail, 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_detail#0:5/subscribe", $cg__input_detail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_detail__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:6"), $cg__input_detail && "__tests__/template.marko_1_input_detail#0:5/subscribe", $wg__input_detail);
		$wg__input_detail || _resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content", "__tests__/template.marko_3*content");
	_html(`<button>${_text_mark($scope0_id, "#text/2", count)}</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#7/fill", count);
	_scope($scope0_id, {
		input_detail: input.detail,
		count,
		"ClosureScopes:input_detail/8": $wi__input_detail && $input_detail__closures,
		"ClosureScopes:input_promise/9": $wi__input_promise && _unfilled_if($scope0_reason, 1) && $input_promise__closures
	}, "__tests__/template.marko", 0, {
		input_detail: ["input.detail"],
		count: "1:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_detail", input.detail, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_detail#5/subscribers", "input_detail");
}, 1);
