// tags/frag-host.marko
const $template$1 = "<section></section><div id=partial></div>";
const $walks$1 = " b b";
const $setup$1 = [[], ["__tests__/tags/frag-host.marko/effect/divAttrs#0", "__tests__/tags/frag-host.marko/effect/sectionAttrs#1"]];
_shells({
	"__tests__/tags/frag-host.marko/content#4": "__tests__/tags/frag-host.marko/content#4",
	"__tests__/tags/frag-host.marko/content#2": "__tests__/tags/frag-host.marko/content#2",
	"__tests__/tags/frag-host.marko": "__tests__/tags/frag-host.marko !__tests__/tags/frag-host.marko/effect/divAttrs#0 __tests__/tags/frag-host.marko/effect/sectionAttrs#1; b ;<section></section><div id=partial></div>"
});
var frag_host_default = _template("__tests__/tags/frag-host.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_b = _client_guard($scope0_reason, 0), $wg__input_b = _write_guard($scope0_reason, 0), $ui__input_mode = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_b__closures = new Set();
	const one = { content: _content_resume("__tests__/tags/frag-host.marko/content#4", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html("<em>one</em>");
	}, $scope0_id) };
	const two = { content: _content_resume("__tests__/tags/frag-host.marko/content#2", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<strong>${_text_mark($scope1_id, "#text/0", input.b, $wg__input_b, $scope0_reason, 0)}</strong>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/frag-host.marko/subscribe/input_b#3", $cg__input_b);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_b__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/frag-host.marko", "2:2"), $cg__input_b && "__tests__/tags/frag-host.marko/subscribe/input_b#3", $wg__input_b);
		$wg__input_b || _resume_branch($scope1_id);
	}, $scope0_id) };
	const sectionAttrs = { content: input.mode ? one : two };
	_html("<section");
	_attrs_content(sectionAttrs, "#section/0", $scope0_id, "section", 1, 0, 0, $scope0_reason, 1);
	const divAttrs = { content: input.mode ? two : one };
	_html(`</section>${_el_mark($scope0_id, "#section/0")}<div id=partial`);
	_attrs_partial_content(divAttrs, { id: 1 }, "#div/1", $scope0_id, "div", 1, 1, 0, $scope0_reason, 1);
	_html(`</div>${_el_mark($scope0_id, "#div/1")}`);
	_script($scope0_id, "__tests__/tags/frag-host.marko/effect/divAttrs#0");
	_script($scope0_id, "__tests__/tags/frag-host.marko/effect/sectionAttrs#1");
	$ui__input_mode && _patch_write($scope0_id, "PatchWrite:one", one, 1);
	$ui__input_mode && _patch_write($scope0_id, "PatchWrite:two", two, 1);
	_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/tags/frag-host.marko/setup/input_mode+one+two#5");
	_scope($scope0_id, {
		input_b: input.b,
		one: $ui__input_mode && one,
		two: $ui__input_mode && two,
		"ClosureScopes:input_b/11": _write_if($scope0_reason, 0) && $input_b__closures
	}, "__tests__/tags/frag-host.marko", 0, {
		input_b: ["input.b"],
		one: "1:9",
		two: "2:9",
		"EventAttributes:#section/0": ["...sectionAttrs", "4:13"],
		"EventAttributes:#div/1": ["...divAttrs", "6:9"]
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/frag-host.marko/subscribers/input_b#6", "input_b");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)($walks$1)};${((_w0) => `<button>toggle</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let mode = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(8 | _updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	frag_host_default({
		mode,
		b: input.b
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/mode#1", mode);
	_scope($scope0_id, {
		mode,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { mode: "1:6" });
}, 1);
