// tags/panel.marko
const $template$2 = "<!><!><button>open</button><!><!>";
const $walks$2 = "b%b b%c";
const $setup$2 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/panel.marko/shell#4",
	"__tests__/tags/panel.marko/content#2"
]], ["__tests__/tags/panel.marko/effect#0"]];
_shells({
	"__tests__/tags/panel.marko/content#2": "__tests__/tags/panel.marko/content#2",
	"__tests__/tags/panel.marko/shell#4": "__tests__/tags/panel.marko/shell#4;b%;<!><!><!>",
	"__tests__/tags/panel.marko": [$setup$2, ";b%b b%;<!><!><button>open</button><!><!>"]
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_broken = _client_guard($scope0_reason, 0), $wg__input_broken = _write_guard($scope0_reason, 0), $fg__input_kept = _filled_guard($scope0_reason, 1), $wi__input_broken = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_broken__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", input.broken, {}, 2, 0, 0, $wg__input_broken, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko/subscribe/input_broken#1", $cg__input_broken);
		$wi__input_broken && _subscribe(_unfilled_if($scope0_reason, 0) && $input_broken__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "1:2"), $cg__input_broken && "__tests__/tags/panel.marko/subscribe/input_broken#1", $wg__input_broken);
	}, void 0, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("failed");
	}, 0, "__tests__/tags/panel.marko/content#2", "__tests__/tags/panel.marko/shell#4");
	let open = false;
	_html(`<button>open</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (open) {
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "#text/0", input.kept, {}, 8, 0, 0, _write_guard($scope0_reason, 1));
			_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "__tests__/tags/panel.marko/setup/input_kept#5");
			_scope($scope2_id, {}, "__tests__/tags/panel.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_script($scope0_id, "__tests__/tags/panel.marko/effect#0");
	$fg__input_kept && _patch_render($scope0_id, "__tests__/tags/panel.marko/setup/input_kept#5", "input_kept");
	_patch_let($scope0_id, "__tests__/tags/panel.marko/fill/open#3", open);
	_scope($scope0_id, {
		input_kept: input.kept,
		open,
		"ClosureScopes:input_broken/8": $wi__input_broken && _unfilled_if($scope0_reason, 0) && $input_broken__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_kept: ["input.kept"],
		open: "5:6"
	}) || $fg__input_kept && _patch_write($scope0_id, "PatchMarkedWrite:input_kept", input.kept, !_server_guard($scope0_reason, 1));
});

// tags/plain.marko
const $template$1 = "<p>none</p>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/plain.marko": "__tests__/tags/plain.marko,<p>none</p>" });
var plain_default = _template("__tests__/tags/plain.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<p>none</p>");
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function fail(message) {
	throw new Error(message);
}
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_broken = _client_guard($scope0_reason, 3), $wg__input_broken = _write_guard($scope0_reason, 3), $cg__input_kept = _client_guard($scope0_reason, 4), $wg__input_kept = _write_guard($scope0_reason, 4), $ui__input_on = _unfilled_if($scope0_reason, 5), $wi__input_on = _write_if($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_broken__closures = new Set();
	const $input_kept__closures = new Set();
	const Broken = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<i>${_text_mark($scope1_id, "#text/0", fail(input.broken), $wg__input_broken, $scope0_reason, 3)}</i>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_broken#1", $cg__input_broken);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_broken__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), $cg__input_broken && "__tests__/template.marko/subscribe/input_broken#1", $wg__input_broken);
		$wg__input_broken || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_broken", input.broken) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_broken#5", "input_broken"), { input_broken: input.broken })]) };
	const Kept = { content: _content_resume("__tests__/template.marko/content#2", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<b>${_text_mark($scope2_id, "#text/0", input.kept, $wg__input_kept, $scope0_reason, 4)}</b>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_kept#3", $cg__input_kept);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_kept__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), $cg__input_kept && "__tests__/template.marko/subscribe/input_kept#3", $wg__input_kept);
		$wg__input_kept || _resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_kept", input.kept) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_kept#6", "input_kept"), { input_kept: input.kept })]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 5) ? 0 : input.on ? panel_default : plain_default, {
		broken: Broken,
		kept: Kept
	}, 1, 0, 0, _write_guard($scope0_reason, 5), $scope0_reason, 5);
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:Broken", Broken, 1);
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:Kept", Kept, 1);
	_client_guard($scope0_reason, 5) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+Broken+Kept#4");
	_scope($scope0_id, {
		input_broken: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.broken,
		input_kept: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 4)) && input.kept,
		Broken: $ui__input_on && Broken,
		Kept: $ui__input_on && Kept,
		"ClosureScopes:input_broken/9": _write_if($scope0_reason, 3) && $input_broken__closures,
		"ClosureScopes:input_kept/10": _write_if($scope0_reason, 4) && $input_kept__closures
	}, "__tests__/template.marko", 0, {
		input_broken: ["input.broken"],
		input_kept: ["input.kept"],
		Broken: "6:9",
		Kept: "7:9"
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_broken", input.broken, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_broken#5", "input_broken"), _filled_guard($scope0_reason, 4) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_kept", input.kept, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_kept#6", "input_kept"));
}, 1);
