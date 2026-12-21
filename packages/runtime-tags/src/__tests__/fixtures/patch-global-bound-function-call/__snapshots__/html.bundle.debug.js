// tags/holder.marko
const $template$2 = "<button>read</button>";
const $walks$2 = " b";
const $setup$2 = [[], ["__tests__/tags/holder.marko/effect#0"]];
_shells({ "__tests__/tags/holder.marko": "__tests__/tags/holder.marko !__tests__/tags/holder.marko/effect#0; ;<button>read</button>" });
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>read</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/holder.marko/effect#0");
	_scope($scope0_id, { input_options: input.options }, "__tests__/tags/holder.marko", 0, { input_options: ["input.options"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_options", input.options, !_server_guard($scope0_reason, 0));
});

// tags/shown.marko
const $template$1 = "<b> </b>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/shown.marko": "__tests__/tags/shown.marko;D ;<b> </b>" });
var shown_default = _template("__tests__/tags/shown.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_theme = _write_guard($scope0_reason, 0), $fg__input_theme = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const theme = input.theme;
	_html(`<b>${_text_mark($scope0_id, "#text/0", theme(), $wg__input_theme, $scope0_reason, 0)}</b>`);
	_script($scope0_id, "__tests__/tags/shown.marko/effect/theme#0", $wg__input_theme, $fg__input_theme);
	_scope($scope0_id, { theme }, "__tests__/tags/shown.marko", 0, { theme: "1:8" }) || $fg__input_theme && _patch_write($scope0_id, "PatchMarkedWrite:theme", theme, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko/shell#4",
	"",
	"__tests__/template.marko/content#2"
]]];
_shells({
	"__tests__/template.marko/shell#7": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template$1}`],
	"__tests__/template.marko/shell#4": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#7"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko/shell#5": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template$2}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_pending = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_pending__closures = new Set();
	const $global$1 = $global();
	const theme = _resume_scoped(function() {
		return $global$1.theme;
	}, "__tests__/template.marko/fn/$theme#0", $scope0_id);
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
			holder_default({ options: { theme } });
			_patch_child_end();
			_scope($scope2_id, {
				_: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 1);
	_try($scope0_id, "#text/1", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.pending, () => {
			const $scope3_id = _scope_id();
			const $childScope2 = _peek_scope_id($scope3_id, "#childScope/0", 1);
			shown_default({ theme });
			_patch_child_end();
			_unfilled_if() && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/theme#8", 0, 1);
			_scope($scope3_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", "4:4");
		}, 1, 0, 1, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_pending#1", 1);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_pending__closures, _scope($scope1_id, { _: ($scope0_page && _unfilled_if() || $wi__input_pending) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), _client_guard($scope0_reason, 2) && "__tests__/template.marko/subscribe/input_pending#1", 0);
		($scope0_page || $wi__input_pending) && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("waiting");
	}, void 0, "__tests__/template.marko/content#2");
	_fill_global_subscribe("__tests__/template.marko/global/$global_theme#3", $scope0_id);
	_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/theme#6", "theme");
	_scope($scope0_id, {
		theme: $ui__input_show && theme,
		"ClosureScopes:input_pending/7": $wi__input_pending && _unfilled_if($scope0_reason, 2) && $input_pending__closures
	}, "__tests__/template.marko", 0, { theme: "1:8" }) || $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:theme", theme);
}, 1);
