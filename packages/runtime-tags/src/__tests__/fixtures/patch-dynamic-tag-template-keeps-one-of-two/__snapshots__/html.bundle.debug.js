// tags/both.marko
const $template$2 = "<button>open</button><!><!><!>";
const $walks$2 = " b%b%c";
const $setup$2 = [[], ["__tests__/tags/both.marko/effect#0"]];
_shells({ "__tests__/tags/both.marko": "__tests__/tags/both.marko !__tests__/tags/both.marko/effect#0; b%b%;<button>open</button><!><!><!>" });
var both_default = _template("__tests__/tags/both.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_pieces = _write_guard($scope0_reason, 0), $fg__input_pieces = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const { Shown, Kept } = input.pieces;
	let open = false;
	_html(`<button>open</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", Shown, {}, 2, 0, 0, $wg__input_pieces, $scope0_reason, 0);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", Kept, {}, 8, 0, 0, $wg__input_pieces);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/both.marko/setup/Kept#2");
			_scope($scope1_id, {}, "__tests__/tags/both.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_script($scope0_id, "__tests__/tags/both.marko/effect#0");
	$fg__input_pieces && _patch_render($scope0_id, "__tests__/tags/both.marko/setup/Kept#2", "Kept");
	_patch_let($scope0_id, "__tests__/tags/both.marko/fill/open#1", open);
	_scope($scope0_id, {
		Kept,
		open
	}, "__tests__/tags/both.marko", 0, {
		Kept: "1:17",
		open: "2:6"
	}) || $fg__input_pieces && _patch_write($scope0_id, "PatchMarkedWrite:Kept", Kept, !_server_guard($scope0_reason, 0));
});

// tags/neither.marko
const $template$1 = "<p>none</p>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/neither.marko": "__tests__/tags/neither.marko,<p>none</p>" });
var neither_default = _template("__tests__/tags/neither.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<p>none</p>");
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_shown_length = _client_guard($scope0_reason, 3), $wg__input_shown_length = _write_guard($scope0_reason, 3), $cg__input_kept = _client_guard($scope0_reason, 4), $wg__input_kept = _write_guard($scope0_reason, 4), $ui__input_on = _unfilled_if($scope0_reason, 5), $wi__input_on = _write_if($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_shown_length__closures = new Set();
	const $input_kept__closures = new Set();
	const Shown = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.shown.length, $wg__input_shown_length, $scope0_reason, 3)}</b>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_shown_length#1", $cg__input_shown_length);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_shown_length__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), $cg__input_shown_length && "__tests__/template.marko/subscribe/input_shown_length#1", $wg__input_shown_length);
		$wg__input_shown_length || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_shown_length", input.shown?.length) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_shown_length#5", "input_shown_length"), { input_shown_length: input.shown?.length })]) };
	const Kept = { content: _content_resume("__tests__/template.marko/content#2", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<i>${_text_mark($scope2_id, "#text/0", input.kept, $wg__input_kept, $scope0_reason, 4)}</i>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_kept#3", $cg__input_kept);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_kept__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_kept && "__tests__/template.marko/subscribe/input_kept#3", $wg__input_kept);
		$wg__input_kept || _resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_kept", input.kept) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_kept#6", "input_kept"), { input_kept: input.kept })]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 5) ? 0 : input.on ? both_default : neither_default, { pieces: {
		Shown,
		Kept
	} }, 1, 0, 0, _write_guard($scope0_reason, 5), $scope0_reason, 5);
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:Shown", Shown, 1);
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:Kept", Kept, 1);
	_client_guard($scope0_reason, 5) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+Shown+Kept#4");
	_scope($scope0_id, {
		input_shown_length: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.shown?.length,
		input_kept: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 4)) && input.kept,
		Shown: $ui__input_on && Shown,
		Kept: $ui__input_on && Kept,
		"ClosureScopes:input_shown_length/10": _write_if($scope0_reason, 3) && $input_shown_length__closures,
		"ClosureScopes:input_kept/11": _write_if($scope0_reason, 4) && $input_kept__closures
	}, "__tests__/template.marko", 0, {
		input_shown_length: ["input.shown.length"],
		input_kept: ["input.kept"],
		Shown: "3:9",
		Kept: "4:9"
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_shown_length", input.shown?.length, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_shown_length#5", "input_shown_length"), _filled_guard($scope0_reason, 4) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_kept", input.kept, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_kept#6", "input_kept"));
}, 1);
