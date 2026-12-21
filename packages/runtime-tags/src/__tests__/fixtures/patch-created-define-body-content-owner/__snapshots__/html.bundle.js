// template.marko
const $Wrap_content2__walks = "D lD%l";
const $Wrap_content2__template = "<p> </p><div><!></div>";
_shells({
	a1: "a1 a4!a2; D%c%;<button><!>:<!></button>",
	a: "a !a0;b%b ;<!><!><button>+</button>",
	a8: `a8 >a>a6;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Wrap_content2__walks)};${$Wrap_content2__template}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	let $input_label__closures;
	let count = 0;
	const Wrap = { content: _content("a5", ({ content }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<p>${_text_mark($scope3_id, "a", count)}</p><div>`);
		_dynamic_tag($scope3_id, "b", content, {}, 2, 0, 0, 0, $scope3_reason, 0);
		_html("</div>");
		_subscribe($count__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }), "a6");
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			const $if_content__n__closures = /* @__PURE__ */ new Set();
			let n = 0;
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "a", 1, 0, $scope0_id);
			Wrap.content({ content: _content("a1", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<button>${_text_mark($scope2_id, "b", input.label, _write_guard($scope0_reason, 2), $scope0_reason, 2)}:${_text_mark($scope2_id, "c", n, 2)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a2");
				$cg__input_label && _patch_render($scope2_id, "a3");
				_subscribe($if_content__n__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_label && "a3"), "a4");
			}, $scope1_id, 0) });
			_patch_child_end($childScope, $scope0_id);
			_patch_let($scope1_id, "a9", n);
			_scope($scope1_id, {
				b: n,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				j: $if_content__n__closures,
				a: _existing_scope($childScope)
			});
			_resume_branch($scope1_id);
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a8"], $scope0_reason, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a7", count);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		g: count,
		i: $count__closures,
		h: _write_if($scope0_reason, 2) && $input_label__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "a10", "f");
}, 1);
