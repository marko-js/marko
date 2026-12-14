// tags/card.marko
const $setup = [[], ["b1"]];
_shells({ b: "b !b1;D b%;<section><button>clear</button><!></section>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b0");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_html("</section>");
	_script($scope0_id, "b1");
	$fg__input_content && _patch_render($scope0_id, "b0", "e");
	_patch_let($scope0_id, "b2", open);
	_scope($scope0_id, { e: input.content }) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a2: [[
		[],
		[],
		["a>", $setup]
	]],
	a: "a;b%;<!><!><!>",
	a4: "a4;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 0), $sg__input_label = _server_guard($scope0_reason, 2), $fg__input_el = _filled_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.el || "div", {}, 10, _content_resume("a2", () => {
				const $scope2_id = _scope_id();
				_scope_reason();
				_set_scope_reason(0);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				card_default({ content: _content_resume("a1", () => {
					_scope_reason();
					const $scope3_id = _scope_id();
					_html(`<em>static ${_text_mark($scope3_id, "a", input.label, $wg__input_label * 2)}</em>`);
					_client_guard($scope0_reason, 2) && _patch_render($scope3_id, "a0");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), "a0", $wg__input_label);
				}, $scope2_id) });
				_patch_child_end();
				_scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				});
			}, $scope1_id), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a3");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a4"], $scope0_reason, 0);
	$fg__input_el && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a3", "e");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.el,
		f: (!$sg__input_label || $ui__input_show || $input_label__closures) && input.label,
		h: $wi__input_label && $input_label__closures
	}) || ($fg__input_el && $ui__input_show && _patch_write($scope0_id, "xe", input.el, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && (!$sg__input_label || $ui__input_show || $input_label__closures) && _patch_write($scope0_id, "xf", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "a5", "f"));
}, 1);
