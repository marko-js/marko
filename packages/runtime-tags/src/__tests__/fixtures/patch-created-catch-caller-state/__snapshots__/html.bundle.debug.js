// tags/detail-view.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/detail-view.marko_3*content",
	"__tests__/tags/detail-view.marko_1*content"
]]];
_shells({
	"__tests__/tags/detail-view.marko_3*content": "__tests__/tags/detail-view.marko_3*content;D ;<p> </p>",
	"__tests__/tags/detail-view.marko_1*content": "__tests__/tags/detail-view.marko_1*content",
	"__tests__/tags/detail-view.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/detail-view.marko_2*shell": "__tests__/tags/detail-view.marko_2*shell;D ;<i> </i>"
});
var detail_view_default = _template("__tests__/tags/detail-view.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_detail = _write_guard($scope0_reason, 0), $cg__input_detail = _client_guard($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 1), $wg__input_error = _write_guard($scope0_reason, 1), $wi__input_detail = _write_if($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_detail__closures = new Set();
	const $input_error__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "#text/0", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "__tests__/tags/detail-view.marko_3_input_error#0:4/subscribe", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope3_id, { _: $wi__input_error && _scope_with_id($scope0_id) }, "__tests__/tags/detail-view.marko", "4:2"), $cg__input_error && "__tests__/tags/detail-view.marko_3_input_error#0:4/subscribe", $wg__input_error);
		$wg__input_error || _resume_branch($scope3_id);
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "#text/0", err.message, 1, 4, 0)}</b>`);
		_if(() => {
			if (input.detail) {
				const $scope2_id = _scope_id();
				_html(`<i>${_text_mark($scope2_id, "#text/0", input.detail, $wg__input_detail, $scope0_reason, 0)}</i>`);
				_script($scope2_id, "__tests__/tags/detail-view.marko_2_input_detail#0:3", $wg__input_detail, _filled_guard($scope0_reason, 0));
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/tags/detail-view.marko_2_input_detail#0:3/subscribe", $cg__input_detail);
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_detail__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"ClosureSignalIndex:input_detail/5": $wi__input_detail && 1
				}, "__tests__/tags/detail-view.marko", "8:6"), $cg__input_detail && "__tests__/tags/detail-view.marko_2_input_detail#0:3/subscribe", $wg__input_detail);
				$wg__input_detail || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/1", 1, $wg__input_detail, 1, 0, 0, ["__tests__/tags/detail-view.marko_2*shell"], $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/detail-view.marko_1_input_detail#0:3/subscribe", $cg__input_detail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_detail__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/detail-view.marko", "6:4"), $cg__input_detail && "__tests__/tags/detail-view.marko_1_input_detail#0:3/subscribe");
	}, 0, "__tests__/tags/detail-view.marko_1*content", "__tests__/tags/detail-view.marko_3*content");
	_scope($scope0_id, {
		input_detail: input.detail,
		"ClosureScopes:input_detail/5": $wi__input_detail && $input_detail__closures,
		"ClosureScopes:input_error/6": $wi__input_error && _unfilled_if($scope0_reason, 1) && $input_error__closures
	}, "__tests__/tags/detail-view.marko", 0, { input_detail: ["input.detail"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_detail", input.detail, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/detail-view.marko_0_input_detail#3/subscribers", "input_detail");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<main>${_w0}${_w1}<button> </button></main>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D/${_w0}&/${_w1}& D m`)("b%c", "b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `D/${_w0}&/${_w1}& D m`)("b%c", "b%c")};${((_w0, _w1) => `<main>${_w0}${_w1}<button> </button></main>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_error = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | $uf__input_error << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	detail_view_default({
		error: input.error,
		detail: input.detail
	});
	_patch_child_end();
	_set_scope_reason(2 | $uf__input_error << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	detail_view_default({
		error: input.error,
		detail: count ? "n" + count : ""
	});
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "#text/3", count)}</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#8/fill", count);
	_scope($scope0_id, {
		count,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
