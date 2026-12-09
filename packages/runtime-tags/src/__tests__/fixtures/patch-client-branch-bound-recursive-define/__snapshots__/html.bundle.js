// tags/card.marko
const $template = "<section><button>clear</button><!><!></section>";
const $walks = "D b%b%l";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0;D b%b%;<section><button>clear</button><!><!></section>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $cr__input_content = _client_renders($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", $cr__input_content ? 0 : c, {}, 2, 0, 0, 1, $cg__input_content << 1, 0, 1);
	_dynamic_tag($scope0_id, "c", $cr__input_content ? 0 : c, {}, 10, 0, 0, 1, $cg__input_content << 1, 0, 1);
	_html("</section>");
	_script($scope0_id, "b0");
	_scope($scope0_id, {});
});

// template.marko
const $Tree_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%c`)($walks);
const $Tree_content__template = /*@__PURE__*/ ((_w0) => `${_w0}<!><!>`)($template);
_shells({
	a3: "a3 !a4",
	a: "a;b%;<!><!><!>",
	a14: [[
		[],
		[],
		["a>a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($Tree_content__template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2), $fg__input_tag = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const Tree = { content: _content("a7", ({ n, label, tag }) => {
		const $scope2_id = _scope_id();
		const $Tree_content__label__closures = /* @__PURE__ */ new Set();
		const $Tree_content__tag__closures = /* @__PURE__ */ new Set();
		const $scope2_reason = _scope_reason(), $cg__label = _client_guard($scope2_reason, 2), $cg__tag = _client_guard($scope2_reason, 3), $wg__label = _write_guard($scope2_reason, 2), $wi__label = _write_if($scope2_reason, 2), $wg__tag = _write_guard($scope2_reason, 3), $ui__tag = _unfilled_if($scope2_reason, 3), $wi__tag = _write_if($scope2_reason, 3);
		_set_scope_reason(0);
		const $childScope2 = _peek_scope_id($scope2_id, "a", 1);
		card_default({ content: _content_resume("a2", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_if(() => {
				if (n) {
					const $scope4_id = _scope_id();
					_set_scope_reason(_updates_from($scope2_reason, 0) << 1 | _updates_from($scope2_reason, 2) << 5 | _updates_from($scope2_reason, 3) << 7);
					const $childScope = _peek_scope_id($scope4_id, "a", 0);
					Tree.content({
						n: n - 1,
						label,
						tag
					});
					_patch_child_end();
					$cg__label && _patch_render($scope4_id, "a0");
					$cg__tag && _patch_render($scope4_id, "a1");
					_subscribe($wi__tag && $Tree_content__tag__closures, _subscribe($wi__label && $Tree_content__label__closures, _scope($scope4_id, {
						_: _scope_with_id($scope3_id),
						a: _write_if($scope2_reason, 0) && _existing_scope($childScope)
					}), $cg__label && "a0", 0), $cg__tag && "a1", 0);
					($wg__label || $wg__tag) && _resume_branch($scope4_id);
					return 0;
				}
			}, $scope3_id, "a", 0, 0);
			_scope($scope3_id, { _: _scope_with_id($scope2_id) });
		}, $scope2_id) });
		_patch_child_end();
		const Inner = { content: _content_resume("a3", () => {
			const $scope5_id = _scope_id();
			_scope_reason();
			_html(`<b>${_text_mark($scope5_id, "b", n, 0, $scope2_reason, 1)}${_text_mark($scope5_id, "c", label, $wg__label * 2, $scope2_reason, 2)}</b>${_el_mark($scope5_id, "a")}`);
			_script($scope5_id, "a4");
			_unfilled_if($scope2_reason, 1) && _patch_subscribe($scope5_id, "a5");
			_unfilled_if($scope2_reason, 2) && _patch_subscribe($scope5_id, "a6", $cg__label);
			_subscribe(_unfilled_if($scope2_reason, 2) && $Tree_content__label__closures, _scope($scope5_id, {
				_: _scope_with_id($scope2_id),
				Ck: $wi__label && 1
			}), $cg__label && "a6");
		}, $scope2_id) };
		_dynamic_tag($scope2_id, "b", _client_renders($scope2_reason, 3) ? 0 : tag, { content: Inner }, 17, 0, 0, $wg__tag, $scope2_reason, 3);
		$ui__tag && _patch_write($scope2_id, "wh", Inner, 1);
		$cg__tag && _patch_render($scope2_id, "a11");
		_scope($scope2_id, {
			e: n,
			f: label,
			g: tag,
			h: $ui__tag && Inner,
			k: $wi__label && $Tree_content__label__closures,
			l: $wi__tag && $Tree_content__tag__closures,
			a: _existing_scope($childScope2)
		}) || (_filled_guard($scope2_reason, 1) && _patch_write($scope2_id, "xe", n, 1) && _patch_subscribers($scope2_id, "a8", "e"), _filled_guard($scope2_reason, 2) && _patch_write($scope2_id, "xf", label, !_server_guard($scope2_reason, 2)) && _patch_subscribers($scope2_id, "a9", "f"), _filled_guard($scope2_reason, 3) && _patch_write($scope2_id, "xg", tag, !_server_guard($scope2_reason, 3)) && _patch_subscribers($scope2_id, "a10", "g"));
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 5 | _updates_from($scope0_reason, 3) << 7);
			const $childScope3 = _peek_scope_id($scope1_id, "a", 3);
			Tree.content({
				n: 1,
				label: input.label,
				tag: input.tag
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a12");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a13");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope3)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a14"], $scope0_reason, 1);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a12", "e");
	$fg__input_tag && $cg__input_show && _patch_render($scope0_id, "a13", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.tag
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)), $fg__input_tag && $ui__input_show && _patch_write($scope0_id, "xf", input.tag, !_server_guard($scope0_reason, 3)));
}, 1);
