// tags/keeper.marko
const $template = "<button class=toggle>t</button><!><!>";
const $walks = " b%c";
const $setup$1 = [[], ["b1"]];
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

// template.marko
const $Level_content__walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks);
const $Level_content__template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template);
const $setup = [
	[],
	[],
	["a>b>", $setup$1]
];
_shells({
	a: [$setup, `;${((_w0) => `D/${_w0}&l`)($Level_content__walks)};${((_w0) => `<main>${_w0}</main>`)($Level_content__template)}`],
	a3: [[
		[],
		[],
		["a>b>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Level_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Level_content__template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const Level = { content: _content("a4", ({ n, label, content }) => {
		const $scope1_id = _scope_id();
		let $Level_content__label__closures;
		const $scope1_reason = _scope_reason(), $wg__label = _write_guard($scope1_reason, 1), $cg__label = _client_guard($scope1_reason, 1), $sg__label = _server_guard($scope1_reason, 1), $wi__label = _write_if($scope1_reason, 1);
		_if(() => {
			if (n) {
				const $scope2_id = _scope_id();
				$Level_content__label__closures ||= /* @__PURE__ */ new Set();
				_set_scope_reason(_updates_from($scope1_reason, 1) << 3);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				Level.content({
					n: n - 1,
					label,
					content: _content_resume("a1", () => {
						_scope_reason();
						const $scope3_id = _scope_id();
						_html(`<em>${_escape(n)}:${_text_mark($scope3_id, "b", label, $wg__label * 2)}</em>`);
						$cg__label && _patch_render($scope3_id, "a0");
						_subscribe($wi__label && $Level_content__label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), "a0", $wg__label);
					}, $scope2_id)
				});
				_patch_child_end();
				$cg__label && _patch_render($scope2_id, "a2");
				_scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				});
				return 0;
			}
		}, $scope1_id, "a", 1, 0, 1, 0, 0, ["a3"], $scope1_reason, 0);
		_set_scope_reason(0);
		const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
		keeper_default({ content });
		_patch_child_end();
		_scope($scope1_id, {
			e: n,
			f: (!$sg__label || $Level_content__label__closures) && label,
			i: $wi__label && $Level_content__label__closures,
			b: _existing_scope($childScope2)
		}) || (_filled_guard($scope1_reason, 0) && _patch_write($scope1_id, "xe", n, 1) && _patch_subscribers($scope1_id, "a5", "e"), _filled_guard($scope1_reason, 1) && (!$sg__label || $Level_content__label__closures) && _patch_write($scope1_id, "xf", label, !$sg__label) && _patch_subscribers($scope1_id, "a6", "f"));
	}, $scope0_id) };
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 3);
	const $childScope3 = _peek_scope_id($scope0_id, "a", 2);
	Level.content({
		n: 2,
		label: input.label
	});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, { a: _existing_scope($childScope3) });
}, 1);
