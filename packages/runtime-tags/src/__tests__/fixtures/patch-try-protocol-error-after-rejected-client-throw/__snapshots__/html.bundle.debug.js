// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_5*content"
]]];
_shells({
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell;D ;<b> </b>",
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell !;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 2), $wg__input_title = _write_guard($scope0_reason, 2), $wi__input_title = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			let open = true;
			_if(() => {
				if (open) {
					const $scope4_id = _scope_id();
					_html(`<p>${_escape(boom("outside"))}</p>`);
					_scope($scope4_id, {}, "__tests__/template.marko", "6:4");
					return 0;
				}
			}, $scope3_id, "#text/0", 1, 1, 0, 0, 1);
			_patch_let($scope3_id, "__tests__/template.marko_3_open#1/fill", open);
			_scope($scope3_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope0_reason, 1);
	_try($scope0_id, "#text/1", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (globalThis.__PATCH_TRY_LATER_SHOWN__) {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "#text/0", input.title, $wg__input_title, $scope0_reason, 2)}</b>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_title#0:5/subscribe", $cg__input_title);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope2_id, { _: $wi__input_title && _scope_with_id($scope1_id) }, "__tests__/template.marko", "9:4"), $cg__input_title && "__tests__/template.marko_2_input_title#0:5/subscribe", $wg__input_title);
				$wg__input_title || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_2*shell"], 0, 0);
		$wi__input_title && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:2");
	}, void 0, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html("caught");
	}, 0, "__tests__/template.marko_5*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, { "ClosureScopes:input_title/6": $wi__input_title && _unfilled_if($scope0_reason, 2) && $input_title__closures }, "__tests__/template.marko", 0);
}, 1);
