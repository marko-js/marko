// tags/tree.marko
const $template = "<li><!><!></li>";
const $walks = "D%b%l";
const $setup = [[]];
_shells({
	b: "b;D%b%;<li><!><!></li>",
	b1: "b1; ;<ul></ul>",
	b0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
const $content = (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_node_children = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<li>${_text_mark($scope0_id, "a", input.node.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}`);
	_if(() => {
		if (input.node.children) {
			const $scope1_id = _scope_id();
			_html("<ul>");
			_for_of(input.node.children, (child) => {
				const $scope2_id = _scope_id();
				_set_scope_reason($uf__input_node_children << 1 | $uf__input_node_children << 3);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				$content({ node: child });
				_patch_child_end();
				_scope($scope2_id, { a: _existing_scope($childScope) });
			}, 0, $scope1_id, "a", 1, 1, 1, 0, 0, "b0", $scope0_reason, 1);
			_html(`</ul>${_el_mark($scope1_id, "a")}`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b2");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["b1"], $scope0_reason, 1);
	_html("</li>");
	_scope($scope0_id, {});
};
var tree_default = _template("b", $content);

// template.marko
_shells({
	a: "a; ;<main></main>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_tree = _updates_from($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_tree = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_tree << 1 | $uf__input_tree << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			tree_default({ node: input.tree });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 1, 0, 0, ["a1"], $scope0_reason, 0);
	_html(`</main>${_el_mark($scope0_id, "a", $wg__input_show)}`);
	$fg__input_tree && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.tree }) || $fg__input_tree && $ui__input_show && _patch_write($scope0_id, "xe", input.tree, !_server_guard($scope0_reason, 1));
}, 1);
