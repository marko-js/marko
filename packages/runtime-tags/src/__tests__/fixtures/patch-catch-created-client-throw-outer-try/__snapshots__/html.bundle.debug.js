// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_3*content"
]]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content !__tests__/template.marko_4",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_4*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 0), $wg__input_fail = _write_guard($scope0_reason, 0), $wi__input_fail = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_fail__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", input.fail ? boom("body") : "ok", $wg__input_fail, $scope0_reason, 0)}</p>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_fail#0:3/subscribe", $cg__input_fail);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:4"), $cg__input_fail && "__tests__/template.marko_2_input_fail#0:3/subscribe", $wg__input_fail);
			$wg__input_fail || _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			let open = true;
			_html(`<button>toggle</button>${_el_mark($scope4_id, "#button/0")}`);
			_if(() => {
				if (open) {
					const $scope5_id = _scope_id();
					_html(`<i>${_escape(boom("catch"))}</i>`);
					_scope($scope5_id, {}, "__tests__/template.marko", "10:8");
					return 0;
				}
			}, $scope4_id, "#text/1", 1, 1, 0, 0, 1);
			_script($scope4_id, "__tests__/template.marko_4");
			_patch_let($scope4_id, "__tests__/template.marko_4_open#2/fill", open);
			_scope($scope4_id, { open }, "__tests__/template.marko", "7:6", { open: "8:12" });
		}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_2*content");
		$wi__input_fail && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2");
	}, void 0, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, 1, 4, 0)}</b>`);
		_scope($scope3_id, {}, "__tests__/template.marko", "13:4");
	}, 0, "__tests__/template.marko_3*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, { "ClosureScopes:input_fail/4": $wi__input_fail && _unfilled_if($scope0_reason, 0) && $input_fail__closures }, "__tests__/template.marko", 0);
}, 1);
