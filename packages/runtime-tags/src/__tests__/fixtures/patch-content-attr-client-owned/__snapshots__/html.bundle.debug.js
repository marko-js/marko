// tags/frag-host.marko
const $template$1 = "<section></section>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/frag-host.marko_2*content": "__tests__/tags/frag-host.marko_2*content,<em>one</em>",
	"__tests__/tags/frag-host.marko_1*content": "__tests__/tags/frag-host.marko_1*content;D ;<strong> </strong>",
	"__tests__/tags/frag-host.marko": "__tests__/tags/frag-host.marko; ;<section></section>"
});
var frag_host_default = _template("__tests__/tags/frag-host.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_b = _client_guard($scope0_reason, 1), $wg__input_b = _write_guard($scope0_reason, 1), $ui__input_mode = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_b__closures = new Set();
	const one = { content: _content_resume("__tests__/tags/frag-host.marko_2*content", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html("<em>one</em>");
	}, $scope0_id) };
	const two = { content: _content_resume("__tests__/tags/frag-host.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<strong>${_text_mark($scope1_id, "#text/0", input.b, $wg__input_b, $scope0_reason, 1)}</strong>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/frag-host.marko_1_input_b#0:3/subscribe", $cg__input_b);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_b__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/frag-host.marko", "2:2"), $cg__input_b && "__tests__/tags/frag-host.marko_1_input_b#0:3/subscribe", $wg__input_b);
		$wg__input_b || _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<section>");
	_attr_content("#section/0", $scope0_id, input.mode ? one : two, 0, 1, $scope0_reason, 2);
	_html(`</section>${_el_mark($scope0_id, "#section/0", _write_guard($scope0_reason, 2))}`);
	$ui__input_mode && _patch_write($scope0_id, "PatchWrite:one", one, 1);
	$ui__input_mode && _patch_write($scope0_id, "PatchWrite:two", two, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/frag-host.marko_0_input_mode#4_one#5_two#6/setup");
	_scope($scope0_id, {
		input_b: _write_if($scope0_reason, 2) && ($ui__input_mode || _unfilled_if($scope0_reason, 1)) && input.b,
		one: $ui__input_mode && one,
		two: $ui__input_mode && two,
		"ClosureScopes:input_b/8": _write_if($scope0_reason, 1) && $input_b__closures
	}, "__tests__/tags/frag-host.marko", 0, {
		input_b: ["input.b"],
		one: "1:9",
		two: "2:9"
	}) || _filled_guard($scope0_reason, 1) && $ui__input_mode && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/frag-host.marko_0_input_b#3/subscribers", "input_b");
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
		b: input.b
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_mode#5/fill", mode);
	_scope($scope0_id, {
		mode,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { mode: "1:6" });
}, 1);
