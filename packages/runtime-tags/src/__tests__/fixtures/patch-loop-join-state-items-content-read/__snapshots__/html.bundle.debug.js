// tags/child.marko
const $template$1 = "<section></section><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/child.marko/content#0": "__tests__/tags/child.marko/content#0;D ;<i> </i>",
	"__tests__/tags/child.marko": "__tests__/tags/child.marko; b%;<section></section><!><!>",
	"__tests__/tags/child.marko/shell#4": "__tests__/tags/child.marko/shell#4;D ;<p> </p>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_b = _client_guard($scope0_reason, 3), $wg__input_b = _write_guard($scope0_reason, 3), $ui__input_mode__OR__input_items = _unfilled_if($scope0_reason, 2), $ui__input_mode = _unfilled_if($scope0_reason, 4), $fg__input_b = _filled_guard($scope0_reason, 3), $wi__input_b = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_b__closures = new Set();
	const frag = { content: _content_resume("__tests__/tags/child.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<i>${_text_mark($scope1_id, "#text/0", input.b, $wg__input_b, $scope0_reason, 3)}</i>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/tags/child.marko/subscribe/input_b#1", $cg__input_b);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_b__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "1:2"), $cg__input_b && "__tests__/tags/child.marko/subscribe/input_b#1", $wg__input_b);
		$wg__input_b || _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<section>");
	_attr_content("#section/0", $scope0_id, input.mode ? frag.content : null, 0, 1, $scope0_reason, 4);
	_html(`</section>${_el_mark($scope0_id, "#section/0", _write_guard($scope0_reason, 4))}`);
	_for_of(input.items, (item) => {
		const $scope2_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 5);
		$fg__input_items && _unfilled_if($scope0_reason, 3) && _patch_write($scope2_id, "PatchMarkedWrite:item", item, !_server_guard($scope0_reason, 5));
		const d = input.b + item;
		_html(`<p>${_text_mark($scope2_id, "#text/0", d, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
		_patch_render($scope2_id, "__tests__/tags/child.marko/setup/input_b+item#6", ((_filled_guard($scope0_reason, 3) ? " ^input_b" : "") + ($fg__input_items ? " item" : "")).slice(1), $scope0_reason, 1);
		_scope($scope2_id, {
			item: $wi__input_b && _unfilled_if($scope0_reason, 1) && item,
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
		}, "__tests__/tags/child.marko", "3:2", { item: "3:6" });
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/tags/child.marko/shell#4", $scope0_reason, 5);
	$ui__input_mode && _patch_write($scope0_id, "PatchWrite:frag_content", frag.content, 1);
	$fg__input_b && _client_guard($scope0_reason, 5) && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_b#5", "input_b");
	_client_guard($scope0_reason, 4) && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_mode+frag_content#2");
	_scope($scope0_id, {
		input_b: _write_if($scope0_reason, 2) && ($ui__input_mode__OR__input_items || _unfilled_if($scope0_reason, 1) || _unfilled_if($scope0_reason, 3)) && input.b,
		frag_content: $ui__input_mode && frag.content,
		"ClosureScopes:input_b/10": $wi__input_b && $input_b__closures
	}, "__tests__/tags/child.marko", 0, {
		input_b: ["input.b"],
		frag_content: ["frag.content", "1:9"]
	}) || $fg__input_b && $ui__input_mode__OR__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/tags/child.marko/subscribers/input_b#3", "input_b");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=l>l</button><button class=m>m</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b b`)($walks$1)};${((_w0) => `${_w0}<button class=l>l</button><button class=m>m</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let list = ["p", "q"];
	let m = false;
	_set_scope_reason(2622 | _updates_from($scope0_reason, 0) << 7);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	child_default({
		b: input.b,
		items: list,
		mode: m
	});
	_patch_child_end();
	_html(`<button class=l>l</button>${_el_mark($scope0_id, "#button/1")}<button class=m>m</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/list#1", list);
	_patch_let($scope0_id, "__tests__/template.marko/fill/m#2", m);
	_scope($scope0_id, {
		list,
		m,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		list: "1:6",
		m: "2:6"
	});
}, 1);
