// template.marko
const $Card_content2__walks = "D D l%l";
const $Card_content2__template = "<section><button> </button><!></section>";
_shells({
	a4: "a4;Db%;<em>static <!></em>",
	a: "a;b%;<!><!><!>",
	a5: `a5 !a>a1;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Card_content2__walks)};${$Card_content2__template}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $wi__input_show__OR__input_label = _write_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	const Card = { content: _content("a0", (input) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		let n = 0;
		_html(`<section><button>${_text_mark($scope3_id, "b", n)}</button>${_el_mark($scope3_id, "a")}`);
		_dynamic_tag($scope3_id, "c", input.content, {}, 2, 0, 0, 0, $scope3_reason, 0);
		_html("</section>");
		_script($scope3_id, "a1");
		_patch_let($scope3_id, "a2", n);
		_scope($scope3_id, { g: n });
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "a", 1);
			Card.content({ content: _content("a4", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<em>static ${_text_mark($scope2_id, "a", input.label, $wg__input_label * 2, $scope0_reason, 2)}</em>`);
				$cg__input_label && _patch_render($scope2_id, "a3");
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_label && _scope_with_id($scope1_id) }), $cg__input_label && "a3", $wg__input_label);
				$wg__input_label || _resume_branch($scope2_id);
			}, $scope1_id, 0) });
			_patch_child_end();
			_scope($scope1_id, {
				_: $wi__input_show__OR__input_label && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a5"], $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		f: _write_if($scope0_reason, 2) && $input_label__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "a6", "e");
}, 1);
