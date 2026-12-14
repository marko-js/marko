// card.marko
_shells({ b: "b;E l%;<section><em> </em><!></section>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<section><em>${_text_mark($scope0_id, "a", input.meta ? input.meta.n : "-", _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_dynamic_tag($scope0_id, "b", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html("</section>");
	_scope($scope0_id, {});
});

// box.marko
const $template = "<article><b> </b><!></article>";
const $walks = "E l%l";
const $setup = [[]];
_shells({ a: "a;E l%;<article><b> </b><!></article>" });
var box_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<article><b>${_text_mark($scope0_id, "a", input.k, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
	_dynamic_tag($scope0_id, "b", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html("</article>");
	_scope($scope0_id, {});
});

// template.marko
_shells({
	c1: "c1; ; ",
	c2: [[
		["c3"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`],
	c: "c !c4;b%b ;<!><!><button>+</button>"
});
var template_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $ui__input_on = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.on ? card_default : null, {}, 10, _content("c2", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_set_scope_reason(2);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		box_default({
			k: count,
			content: _content("c1", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 2));
				$cg__input_label && _patch_render($scope2_id, "c0");
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id) }), $cg__input_label && "c0", $wg__input_label);
				$wg__input_label || _resume_branch($scope2_id);
			}, $scope1_id, 0)
		});
		_patch_child_end();
		_subscribe($count__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		}), "c3", 0);
		_resume_branch($scope1_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "c4");
	_patch_let($scope0_id, "c6", count);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.label,
		g: count,
		h: _write_if($scope0_reason, 2) && $input_label__closures,
		i: $count__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "c5", "f");
}, 1);
