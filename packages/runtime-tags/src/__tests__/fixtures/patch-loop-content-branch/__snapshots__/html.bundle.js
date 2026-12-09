// tags/card/index.marko
const $template = "<li><b> </b><!></li>";
const $walks = "E l%l";
const $setup = [[]];
_shells({ b: "b;E l%;<li><b> </b><!></li>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<li><b>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
	_dynamic_tag($scope0_id, "b", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html("</li>");
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a3: "a3;b%;<!><!><!>",
	a: "a; ;<ul></ul>",
	a4: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`],
	a2: "a2;D ;<em> </em>",
	a5: "a5;D ;<span> </span>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 0), $wg__input_items = _write_guard($scope0_reason, 0), $wi__input_items = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<ul>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $ui__input_items = _unfilled_if($scope0_reason, 0);
		const $for_content__item_n__closures = /* @__PURE__ */ new Set();
		const $for_content__item_alt__closures = /* @__PURE__ */ new Set();
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		card_default({
			title: item.t,
			content: _content("a3", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_if(() => {
					if (item.alt) {
						const $scope3_id = _scope_id();
						_html(`<em>${_text_mark($scope3_id, "a", item.n, $wg__input_items, $scope0_reason, 0)}</em>`);
						$cg__input_items && _patch_render($scope3_id, "a0");
						_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__item_n__closures, _scope($scope3_id, { _: $wi__input_items && _scope_with_id($scope2_id) }), $cg__input_items && "a0", $wg__input_items);
						$wg__input_items || _resume_branch($scope3_id);
						return 0;
					} else {
						const $scope4_id = _scope_id();
						_html(`<span>${_text_mark($scope4_id, "a", item.n, $wg__input_items, $scope0_reason, 0)}</span>`);
						$cg__input_items && _patch_render($scope4_id, "a1");
						_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__item_n__closures, _scope($scope4_id, {
							_: $wi__input_items && _scope_with_id($scope2_id),
							Ch: $wi__input_items && 1
						}), $cg__input_items && "a1", $wg__input_items);
						$wg__input_items || _resume_branch($scope4_id);
						return 1;
					}
				}, $scope2_id, "a", 1, $wg__input_items, 1, 0, 0, ["a2", "a5"], $scope0_reason, 0);
				$cg__input_items && _patch_render($scope2_id, "a6");
				$wi__input_items && _subscribe(_unfilled_if($scope0_reason, 0) && $for_content__item_alt__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_items && "a6", $wg__input_items);
			}, $scope1_id, 0)
		});
		_patch_child_end();
		_scope($scope1_id, {
			h: $wi__input_items && $ui__input_items && $for_content__item_n__closures,
			g: $wi__input_items && $ui__input_items && $for_content__item_alt__closures,
			a: _existing_scope($childScope)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a4", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "a")}`);
	_scope($scope0_id, {});
}, 1);
