// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_4*content"
], [
	"PatchTryBody:#text/1",
	"__tests__/template.marko_2*content",
	"__tests__/template.marko_7*content"
]]];
_shells({
	"__tests__/template.marko_7*content": "__tests__/template.marko_7*content",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;b%;<!><!><!>",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell;D ;<b> </b>",
	"__tests__/template.marko_5*shell": "__tests__/template.marko_5*shell !;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 1), $cg__input_title = _client_guard($scope0_reason, 2), $wg__input_title = _write_guard($scope0_reason, 2), $wi__input_title = _write_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_show__closures = new Set();
	const $input_title__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope5_id = _scope_id();
				let open = true;
				_if(() => {
					if (open) {
						const $scope6_id = _scope_id();
						_html(`<p>${_escape(boom("branch"))}</p>`);
						_scope($scope6_id, {}, "__tests__/template.marko", "7:6");
						return 0;
					}
				}, $scope5_id, "#text/0", 1, 1, 0, 0, 1);
				_patch_let($scope5_id, "__tests__/template.marko_5_open#1/fill", open);
				_scope($scope5_id, {}, "__tests__/template.marko", "5:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko_5*shell"], $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_show#0:4/subscribe", $cg__input_show);
		$wi__input_show && _subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_show && "__tests__/template.marko_1_input_show#0:4/subscribe", $wg__input_show);
	}, void 0, (err) => {
		const $scope4_reason = _scope_reason();
		const $scope4_id = _scope_id();
		_html(`<i>${_text_mark($scope4_id, "#text/0", err.message, 1, 4, 0)}</i>`);
		_scope($scope4_id, {}, "__tests__/template.marko", "9:4");
	}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_1*content");
	_try($scope0_id, "#text/1", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_if(() => {
			if (globalThis.__PATCH_TRY_THROW_SHOWN__) {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "#text/0", input.title, $wg__input_title, $scope0_reason, 2)}</b>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_title#0:5/subscribe", $cg__input_title);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope3_id, { _: $wi__input_title && _scope_with_id($scope2_id) }, "__tests__/template.marko", "12:4"), $cg__input_title && "__tests__/template.marko_3_input_title#0:5/subscribe", $wg__input_title);
				$wg__input_title || _resume_branch($scope3_id);
				return 0;
			}
		}, $scope2_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_3*shell"], 0, 0);
		$wi__input_title && _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "11:2");
	}, void 0, () => {
		_scope_reason();
		const $scope7_id = _scope_id();
		_html("caught");
	}, 0, "__tests__/template.marko_7*content", "__tests__/template.marko_2*content");
	_scope($scope0_id, {
		"ClosureScopes:input_show/6": $wi__input_show && _unfilled_if($scope0_reason, 1) && $input_show__closures,
		"ClosureScopes:input_title/7": $wi__input_title && _unfilled_if($scope0_reason, 2) && $input_title__closures
	}, "__tests__/template.marko", 0);
}, 1);
