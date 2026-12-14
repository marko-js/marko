// tags/card.marko
const $template = "<section><button>clear</button><!></section>";
const $walks = "D b%l";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0;D b%;<section><button>clear</button><!></section>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : c, {}, 2, 0, 0, 1, _client_guard($scope0_reason, 0) << 1, 0, 1);
	_html("</section>");
	_script($scope0_id, "b0");
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a7: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_tag = _write_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 0), $wi__input_tag = _write_if($scope0_reason, 2), $wg__input_p = _write_guard($scope0_reason, 3), $sg__input_label = _server_guard($scope0_reason, 1), $sg__input_tag = _server_guard($scope0_reason, 2), $sg__input_p = _server_guard($scope0_reason, 3), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_p = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let $input_tag__closures;
	let $input_p__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			$input_tag__closures ||= /* @__PURE__ */ new Set();
			$input_p__closures ||= /* @__PURE__ */ new Set();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "a", 2);
			card_default({ content: _content_resume("a6", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				const Inner = { content: _content_resume("a0", () => {
					const $scope3_id = _scope_id();
					_scope_reason();
					_html(`<b>${_text_mark($scope3_id, "b", input.label, _write_guard($scope0_reason, 1))}</b>${_el_mark($scope3_id, "a")}`);
					_script($scope3_id, "a1");
					_client_guard($scope0_reason, 1) && _patch_render($scope3_id, "a2");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), "a2");
				}, $scope2_id) };
				_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.tag, { content: Inner }, 0, 0, 0, $wg__input_tag);
				_await($scope2_id, "b", input.p, (v) => {
					const $scope4_id = _scope_id();
					_dynamic_tag($scope4_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.tag, { content: Inner }, 8, 0, 0, $wg__input_tag);
					_html(_text_mark($scope4_id, "b", v, $wg__input_p * 2));
					_subscribe($wi__input_tag && $input_tag__closures, _scope($scope4_id, { Ci: $wi__input_tag && 1 }), "a3", $wg__input_tag || $wg__input_p);
				}, void 0, 1, 0, 1, $scope0_reason, 3);
				_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "a4");
				_subscribe($wi__input_p && $input_p__closures, _subscribe($wi__input_tag && $input_tag__closures, _scope($scope2_id, {
					c: $wi__input_tag && Inner,
					_: _scope_with_id($scope1_id)
				}), "a5", $wg__input_tag), "a4", $wg__input_tag);
				$wg__input_tag || $wg__input_p && _resume_branch($scope2_id);
			}, $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a7"], $scope0_reason, 0);
	_scope($scope0_id, {
		e: (!$sg__input_label || $ui__input_show || $input_label__closures) && input.label,
		f: (!$sg__input_tag || $ui__input_show || $input_tag__closures) && input.tag,
		g: (!$sg__input_p || $ui__input_show || $input_p__closures) && input.p,
		h: $wi__input_label && $input_label__closures,
		i: $wi__input_tag && $input_tag__closures,
		j: $wi__input_p && $input_p__closures
	}) || (_filled_guard($scope0_reason, 1) && (!$sg__input_label || $ui__input_show || $input_label__closures) && _patch_write($scope0_id, "xe", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "a8", "e"), _filled_guard($scope0_reason, 2) && (!$sg__input_tag || $ui__input_show || $input_tag__closures) && _patch_write($scope0_id, "xf", input.tag, !$sg__input_tag) && _patch_subscribers($scope0_id, "a9", "f"), _filled_guard($scope0_reason, 3) && (!$sg__input_p || $ui__input_show || $input_p__closures) && _patch_write($scope0_id, "xg", input.p, !$sg__input_p) && _patch_subscribers($scope0_id, "a10", "g"));
}, 1);
