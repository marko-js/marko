// tags/custom-tag.marko
const $template = "<!><!><div> </div>";
const $walks = "b%bD l";
const $setup$1 = [[]];
_shells({ b: "b;b%bD ;<!><!><div> </div>" });
var custom_tag_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.thing.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html(`<div>${_text_mark($scope0_id, "b", input.thing.x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</div>`);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a2: "a2,Goodbye",
	a1: "a1;b%;Hello <!>",
	a: [$setup, `;${((_w0) => `b/${_w0}&`)($walks)};${((_w0) => `<!>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_name = _client_guard($scope0_reason, 2), $wg__input_name = _write_guard($scope0_reason, 2), $uf__input_x = _updates_from($scope0_reason, 1), $ui__input_x = _unfilled_if($scope0_reason, 1), $ui__input_name = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_name__closures = /* @__PURE__ */ new Set();
	_set_scope_reason($uf__input_x << 1 | $uf__input_x << 3);
	let $thing;
	if (input.x) $thing = attrTag({
		x: 1,
		content: _content("a1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`Hello ${_text_mark($scope1_id, "a", input.name, $wg__input_name * 2, $scope0_reason, 2)}`);
			$cg__input_name && _patch_render($scope1_id, "a0");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_name__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_name && "a0", $wg__input_name);
			$wg__input_name || _resume_branch($scope1_id);
		}, $scope0_id, 0)
	});
	else $thing = attrTag({
		x: 2,
		content: _content("a2", () => {
			_scope_reason();
			_scope_id();
			_html("Goodbye");
		}, $scope0_id, 0)
	});
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	custom_tag_default({ thing: $thing });
	_patch_child_end();
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_x || $ui__input_name) && input.name,
		f: _write_if($scope0_reason, 2) && ($ui__input_name || $ui__input_x) && $input_name__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 2) && $ui__input_x && _patch_write($scope0_id, "xe", input.name, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "a3", "e");
}, 1);
