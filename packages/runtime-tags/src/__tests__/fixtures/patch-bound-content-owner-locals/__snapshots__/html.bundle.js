// tags/host.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b0: "b0;D%c%;<i><!>:<!></i>",
	b: "b;b%;<!><!><!>",
	b2: "b2;b%;<!><!><!>"
});
var host_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 8), $wi__input_show__OR__input_wrap__OR__input_items__OR__input_label = _write_if($scope0_reason, 4), $ui__input_wrap__OR__input_items = _unfilled_if($scope0_reason, 2), $ui__input_show__OR__input_items = _unfilled_if($scope0_reason, 1), $ui__input_show__OR__input_wrap = _unfilled_if($scope0_reason, 0), $ui__input_show__OR__input_wrap__OR__input_items = _unfilled_if($scope0_reason, 3), $fg__input_wrap = _filled_guard($scope0_reason, 6), $fg__input_items = _filled_guard($scope0_reason, 7), $cg__input_show = _client_guard($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let $input_label__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			let $item;
			forOf(input.items, (entry) => $item = attrTags($item, { content: _content_resume("b0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<i>${_text_mark($scope2_id, "a", entry.text, 1, 4, 0)}:${_text_mark($scope2_id, "b", input.label, _write_guard($scope0_reason, 8) * 2, $scope0_reason, 8)}</i>`);
				_unfilled_if($scope0_reason, 8) && _patch_subscribe($scope2_id, "b1", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 8) && $input_label__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_wrap__OR__input_items__OR__input_label && _scope_with_id($scope1_id) }), $cg__input_label && "b1");
			}, $scope1_id, ($scope) => [
				{ 2: entry?.text },
				$scope && ($scope0_page || _filled_guard($scope0_reason, 8) && _patch_write($scope0_id, "xg", input.label) && _patch_subscribers($scope0_id, "b6", "g"), { g: input.label }),
				$scope && { _: $scope($scope0_id) }
			]) }));
			_dynamic_tag($scope1_id, "a", input.wrap, { item: $item }, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2, 0, 6);
			_patch_render($scope1_id, "b5", ((_filled_guard($scope0_reason, 6) ? " ^e" : "") + (_filled_guard($scope0_reason, 7) ? " ^f" : "")).slice(1), $scope0_reason, 2);
			$wi__input_show__OR__input_wrap__OR__input_items__OR__input_label && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["b2"], $scope0_reason, 5);
	$fg__input_wrap && $cg__input_show && _patch_render($scope0_id, "b3", "e");
	$fg__input_items && $cg__input_show && _patch_render($scope0_id, "b4", "f");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_items || $ui__input_wrap__OR__input_items) && input.wrap,
		f: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_wrap || $ui__input_wrap__OR__input_items) && input.items,
		g: _write_if($scope0_reason, 3) && ($ui__input_show__OR__input_wrap__OR__input_items || _unfilled_if($scope0_reason, 8)) && input.label,
		j: _write_if($scope0_reason, 8) && $input_label__closures
	}) || ($fg__input_wrap && $ui__input_show__OR__input_items && _patch_write($scope0_id, "xe", input.wrap, !_server_guard($scope0_reason, 6)), $fg__input_items && $ui__input_show__OR__input_wrap && _patch_write($scope0_id, "xf", input.items, !_server_guard($scope0_reason, 7)), _filled_guard($scope0_reason, 8) && $ui__input_show__OR__input_wrap__OR__input_items && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 8)) && _patch_subscribers($scope0_id, "b6", "g"));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: "a0 !a1",
	a: [$setup, `;${((_w0) => `D/${_w0}&l`)("b%c")};${((_w0) => `<main>${_w0}</main>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show__OR__input_items = _updates_from($scope0_reason, 0), $uf__input_show = _updates_from($scope0_reason, 2), $uf__input_items = _updates_from($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html("<main>");
	_set_scope_reason($uf__input_show << 1 | $uf__input_show__OR__input_items << 3 | $uf__input_items << 5 | $uf__input_show__OR__input_items << 7 | _updates_from($scope0_reason, 1) << 9 | $uf__input_show << 11 | $uf__input_items << 15 | _updates_from($scope0_reason, 4) << 17);
	const $childScope = _peek_scope_id($scope0_id, "a", 1);
	host_default({
		show: input.show,
		items: input.items,
		label: input.label,
		wrap: attrTag({ content: _content_resume("a0", ({ item }) => {
			const $scope1_reason = _scope_reason(), $wg__item = _write_guard($scope1_reason, 0);
			const $scope1_id = _scope_id();
			_patch_write($scope1_id, "xe", item);
			let open = true;
			_html(`<button class=toggle>toggle</button>${_el_mark($scope1_id, "a")}`);
			_if(() => {
				{
					const $scope2_id = _scope_id();
					_for_of(item, (entry) => {
						const $scope3_id = _scope_id();
						_dynamic_tag($scope3_id, "a", entry.content, {}, 0, 0, 0, $wg__item);
						_write_if($scope1_reason, 0) && _scope($scope3_id, {});
					}, 0, $scope2_id, "a", $wg__item, $wg__item);
					_scope($scope2_id, {});
					return 0;
				}
			}, $scope1_id, "b");
			_script($scope1_id, "a1");
			_patch_render($scope1_id, "a3", "e");
			_patch_let($scope1_id, "a2", open);
			_scope($scope1_id, {
				e: item,
				f: open
			});
		}, $scope0_id) })
	});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
