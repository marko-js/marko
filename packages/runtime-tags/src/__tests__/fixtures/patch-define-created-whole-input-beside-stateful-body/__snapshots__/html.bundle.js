// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
_shells({
	a1: "a1",
	a: "a !a4;b%b%b ;<!><!><!><button>toggle</button>",
	a2: `a2;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template)}`,
	a3: "a3;b%bD ;<!><!><span> </span>",
	a0: "a0;D ;<em> </em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_other = _unfilled_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 3), $fg__input_other = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = false;
	const Panel = { content: _content_resume("a1", (attrs) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $ui__attrs_isOpen = _unfilled_if($scope1_reason, 1);
		_if(() => {
			if (attrs.isOpen) {
				const $scope3_id = _scope_id();
				_for_of(attrs.item, (it) => {
					const $scope4_id = _scope_id();
					_html(`<em>${_text_mark($scope4_id, "a", it.label, _write_guard($scope1_reason, 2), $scope1_reason, 2)}</em>`);
					_scope($scope4_id, {});
				}, 0, $scope3_id, "a", 1, 1, 1, 0, 0, "a0", $scope1_reason, 2);
				_html(`<span>${_text_mark($scope3_id, "b", Object.keys(attrs).length, _write_guard($scope1_reason, 0), $scope1_reason, 0)}</span>`);
				_scope($scope3_id, { _: _write_if($scope1_reason, 0) && _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "a", 1, _write_guard($scope1_reason, 1), 1, 0, 0, ["a3"], $scope1_reason, 1);
		_filled_guard($scope1_reason, 2) && $ui__attrs_isOpen && _patch_write($scope1_id, "we", attrs?.item, 1);
		_write_if($scope1_reason, 1) && _scope($scope1_id, { e: $ui__attrs_isOpen && attrs?.item });
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			_set_scope_reason(0);
			let $item;
			$item = attrTag({ label: "x" });
			const $childScope = _peek_scope_id($scope2_id, "a", 0);
			Panel.content({
				isOpen: true,
				item: $item
			});
			_patch_child_end();
			_scope($scope2_id, { a: _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : Tag, {
		isOpen: true,
		item: attrTag({ label: input.label + "!" })
	}, 8);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a4");
	$ui__input_other && _patch_write($scope0_id, "wj", Panel, 1);
	_patch_render($scope0_id, "a5", 0, $scope0_reason, 2);
	_patch_render($scope0_id, "a6", (($fg__input_label ? " h" : "") + ($fg__input_other ? " l" : "")).slice(1));
	_patch_let($scope0_id, "a7", open);
	_scope($scope0_id, {
		h: input.label,
		i: open,
		j: $ui__input_other && Panel,
		l: Tag
	}) || ($fg__input_label && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 3)), $fg__input_other && _patch_write($scope0_id, "xl", Tag, !_server_guard($scope0_reason, 2)));
}, 1);
