// tags/frag-host.marko
const $template$1 = "<section></section>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/frag-host.marko_1*content": "__tests__/tags/frag-host.marko_1*content;D ;<em> </em>",
	"__tests__/tags/frag-host.marko": "__tests__/tags/frag-host.marko; ;<section></section>"
});
var frag_host_default = _template("__tests__/tags/frag-host.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 1), $wg__input_note = _write_guard($scope0_reason, 1), $ui__input_mode = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_note__closures = new Set();
	const frag = { content: _content_resume("__tests__/tags/frag-host.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 1)}</em>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/frag-host.marko_1_input_note#0:3/subscribe", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/frag-host.marko", "1:2"), $cg__input_note && "__tests__/tags/frag-host.marko_1_input_note#0:3/subscribe", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<section>");
	_attr_content("#section/0", $scope0_id, input.mode ? frag.content : null, 0, 1, $scope0_reason, 2);
	_html(`</section>${_el_mark($scope0_id, "#section/0", _write_guard($scope0_reason, 2))}`);
	$ui__input_mode && _patch_write($scope0_id, "PatchWrite:frag_content", frag.content, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/frag-host.marko_0_input_mode#4_frag_content#6/setup");
	_scope($scope0_id, {
		input_note: _write_if($scope0_reason, 2) && ($ui__input_mode || _unfilled_if($scope0_reason, 1)) && input.note,
		frag_content: $ui__input_mode && frag.content,
		"ClosureScopes:input_note/8": _write_if($scope0_reason, 1) && $input_note__closures
	}, "__tests__/tags/frag-host.marko", 0, {
		input_note: ["input.note"],
		frag_content: ["frag.content", "1:9"]
	}) || _filled_guard($scope0_reason, 1) && $ui__input_mode && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/frag-host.marko_0_input_note#3/subscribers", "input_note");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)(" b");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)(" b")};${((_w0) => `<button>toggle</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let mode = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	frag_host_default({
		mode,
		note: input.note
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_mode#5/fill", mode);
	_scope($scope0_id, {
		mode,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { mode: "1:6" });
}, 1);
