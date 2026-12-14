// tags/card.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b2"]]];
_shells({
	b2: "b2 !b0; b%;<button>clear</button><!><!>",
	b: [$setup, ";b%;<!><!><!>"]
});
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_content__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", resolveAfter("v", 1), (v) => {
		const $scope1_id = _scope_id();
		let c = input.content;
		_html(`<button>clear</button>${_el_mark($scope1_id, "a")}`);
		_dynamic_tag($scope1_id, "b", _client_renders($scope0_reason, 0) ? 0 : c, {}, 2, 0, 0, 1, $cg__input_content << 1, 0, 1);
		_script($scope1_id, "b0");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b1", $cg__input_content);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_content__closures, _scope($scope1_id, {}), $cg__input_content && "b1");
	}, 1, 0, 1, 0, 0, 0);
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_content__closures });
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $sg__input_label = _server_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			card_default({ content: _content_resume("a1", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<em>static ${_text_mark($scope2_id, "a", input.label, $wg__input_label * 2)}</em>`);
				_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "a0");
				_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a0", $wg__input_label);
			}, $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_scope($scope0_id, {
		e: (!$sg__input_label || _unfilled_if($scope0_reason, 0) || $input_label__closures) && input.label,
		f: $wi__input_label && $input_label__closures
	}) || _filled_guard($scope0_reason, 1) && (!$sg__input_label || _unfilled_if($scope0_reason, 0) || $input_label__closures) && _patch_write($scope0_id, "xe", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "a3", "e");
}, 1);
