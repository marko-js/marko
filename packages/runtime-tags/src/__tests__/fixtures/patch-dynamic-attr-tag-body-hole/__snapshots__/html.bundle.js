// card.marko
const $template = "<section><em> </em><!><!></section>";
const $walks = "E l%b%l";
const $setup$1 = [[]];
_shells({ a: "a;E l%b%;<section><em> </em><!><!></section>" });
var card_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<section><em>${_text_mark($scope0_id, "a", input.meta.n, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 1) ? 0 : input.meta.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_dynamic_tag($scope0_id, "c", input.content, {}, 10, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	_html("</section>");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	["b0"],
	["a>", $setup$1]
];
_shells({
	b3: "b3; ; ",
	b1: "b1; ; ",
	b: [$setup, `;${((_w0) => `/${_w0}& b`)($walks)};${((_w0) => `${_w0}<button>+</button>`)($template)}`]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	card_default({
		meta: attrTag({
			n: count,
			content: _content("b1", () => {
				_scope_reason();
				const $scope1_id = _scope_id();
				_html(_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 0));
				$cg__input_label && _patch_render($scope1_id, "b2");
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: $wi__input_label && _scope_with_id($scope0_id) }), $cg__input_label && "b2", $wg__input_label);
				$wg__input_label || _resume_branch($scope1_id);
			}, $scope0_id, 0)
		}),
		content: _content("b3", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(_text_mark($scope2_id, "a", input.label, $wg__input_label * 2, $scope0_reason, 0));
			$cg__input_label && _patch_render($scope2_id, "b4");
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, {
				_: $wi__input_label && _scope_with_id($scope0_id),
				Cg: $wi__input_label && 1
			}), $cg__input_label && "b4", $wg__input_label);
			$wg__input_label || _resume_branch($scope2_id);
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b5", count);
	_scope($scope0_id, {
		f: count,
		g: $wi__input_label && _unfilled_if($scope0_reason, 0) && $input_label__closures,
		a: _existing_scope($childScope)
	});
}, 1);
