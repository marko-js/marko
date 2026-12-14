// tags/keeper.marko
const $template$1 = "<button class=toggle>t</button><!><!>";
const $walks$1 = " b%c";
const $setup$2 = [[], ["b1"]];
_shells({ b: "b !b1; b%;<button class=toggle>t</button><!><!>" });
var keeper_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>t</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b0");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "b1");
	$fg__input_content && _patch_render($scope0_id, "b0", "e");
	_patch_let($scope0_id, "b2", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// tags/level.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1);
const $setup$1 = [
	[],
	[],
	["b>", $setup$2]
];
_shells({
	c: [$setup$1, `;${((_w0) => `b%b/${_w0}&b`)($walks$1)};${((_w0) => `<!><!>${_w0}<!>`)($template$1)}`],
	c5: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
const $content = (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_n = _write_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_n = _client_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 1), $sg__input_label = _server_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 1), $wi__input_n = _write_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_n__closures = /* @__PURE__ */ new Set();
	let $input_label__closures;
	_if(() => {
		if (input.n) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			$content({
				n: input.n - 1,
				label: input.label,
				content: _content_resume("c2", () => {
					_scope_reason();
					const $scope2_id = _scope_id();
					_html(`<em>${_text_mark($scope2_id, "a", input.n, $wg__input_n)}:${_text_mark($scope2_id, "b", input.label, $wg__input_label * 2)}</em>`);
					$cg__input_n && _patch_render($scope2_id, "c0");
					$cg__input_label && _patch_render($scope2_id, "c1");
					_subscribe($wi__input_label && $input_label__closures, _subscribe($wi__input_n && $input_n__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "c0", $wg__input_n || $wg__input_label), "c1", $wg__input_n || $wg__input_label);
				}, $scope1_id)
			});
			_patch_child_end();
			$cg__input_n && _patch_render($scope1_id, "c3");
			$cg__input_label && _patch_render($scope1_id, "c4");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_n, 1, 0, 0, ["c5"], $scope0_reason, 0);
	_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	keeper_default({ content: input.content });
	_patch_child_end();
	$fg__input_label && $cg__input_n && _patch_render($scope0_id, "c4", "f");
	_scope($scope0_id, {
		e: input.n,
		f: (!$sg__input_label || _unfilled_if($scope0_reason, 0) || $input_label__closures) && input.label,
		h: $wi__input_n && $input_n__closures,
		i: $wi__input_label && $input_label__closures,
		b: _existing_scope($childScope2)
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.n, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "c6", "e"), $fg__input_label && (!$sg__input_label || _unfilled_if($scope0_reason, 0) || $input_label__closures) && _patch_write($scope0_id, "xf", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "c7", "f"));
};
var level_default = _template("c", $content);

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D/${_w0}&l`)($walks)};${((_w0) => `<main>${_w0}</main>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	level_default({
		n: 2,
		label: input.label
	});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
