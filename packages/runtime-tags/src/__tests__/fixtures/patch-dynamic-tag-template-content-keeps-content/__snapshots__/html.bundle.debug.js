// tags/box.marko
const $template$3 = "<section><!></section>";
const $walks$3 = "D%l";
const $setup$3 = [[]];
_shells({ "__tests__/tags/box.marko": "__tests__/tags/box.marko;D%;<section><!></section>" });
var box_default = _template("__tests__/tags/box.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/tags/box.marko", 0);
});

// tags/frame.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/frame.marko/content#0": "__tests__/tags/frame.marko/content#0 !__tests__/tags/frame.marko/effect#1",
	"__tests__/tags/frame.marko": "__tests__/tags/frame.marko;b%;<!><!><!>"
});
var frame_default = _template("__tests__/tags/frame.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_kept = _client_guard($scope0_reason, 2), $ui__input_box = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_kept__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", input.box, {}, 10, _content_resume("__tests__/tags/frame.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		let shown = input.kept;
		_html(`<button>close</button>${_el_mark($scope1_id, "#button/0")}`);
		_dynamic_tag($scope1_id, "#text/1", _client_renders($scope0_reason, 2) ? 0 : shown, {}, 2, 0, 0, 1, $cg__input_kept << 1, 0, 1);
		_script($scope1_id, "__tests__/tags/frame.marko/effect#1");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/frame.marko/subscribe/input_kept#2", $cg__input_kept);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_kept__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/frame.marko", "1:4"), $cg__input_kept && "__tests__/tags/frame.marko/subscribe/input_kept#2");
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_kept", input.kept) && _patch_subscribers($scope0_id, "__tests__/tags/frame.marko/subscribers/input_kept#3", "input_kept"), { input_kept: input.kept })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		input_kept: _write_if($scope0_reason, 1) && ($ui__input_box || _unfilled_if($scope0_reason, 2)) && input.kept,
		"ClosureScopes:input_kept/5": _write_if($scope0_reason, 2) && $input_kept__closures
	}, "__tests__/tags/frame.marko", 0, { input_kept: ["input.kept"] }) || _filled_guard($scope0_reason, 2) && $ui__input_box && _patch_write($scope0_id, "PatchMarkedWrite:input_kept", input.kept, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/tags/frame.marko/subscribers/input_kept#3", "input_kept");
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
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 1), $wg__input_note = _write_guard($scope0_reason, 1), $ui__input_on = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const Kept = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 1)}</b>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_note#1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#3", "input_note"), { input_note: input.note })]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.on ? frame_default : plain_default, {
		box: box_default,
		kept: Kept
	}, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:Kept", Kept, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+Kept#2");
	_scope($scope0_id, {
		input_note: _write_if($scope0_reason, 2) && ($ui__input_on || _unfilled_if($scope0_reason, 1)) && input.note,
		Kept: $ui__input_on && Kept,
		"ClosureScopes:input_note/7": _write_if($scope0_reason, 1) && $input_note__closures
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		Kept: "4:9"
	}) || _filled_guard($scope0_reason, 1) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#3", "input_note");
}, 1);
