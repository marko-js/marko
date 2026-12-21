// shop.marko
const $template$1 = "<!><html lang=en><head><title>Shop</title></head><body><p> </p></body></html>";
const $walks$1 = "bDbE n";
const $setup$1 = [["_"]];
_shells({ b: "b _," });
var shop_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<!doctype html><html lang=en><head><title>Shop</title>${_flush_head()}</head><body><p>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`), _trailers("</body></html>");
	_scope($scope0_id, {});
}, 1);

// blog.marko
const $template = "<!><html lang=fr><head><title>Blog</title></head><body><p> </p></body></html>";
const $walks = "bDbE n";
const $setup = [["_"]];
_shells({ a: "a _," });
var blog_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<!doctype html><html lang=fr><head><title>Blog</title>${_flush_head()}</head><body><p>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`), _trailers("</body></html>");
	_scope($scope0_id, {});
}, 1);

// template.marko
const $Shop_withLoadAssets = withLoadAssets(() => shop_default, "b", flush, "_b");
const $Blog_withLoadAssets = withLoadAssets(() => blog_default, "a", flush, "_a");
_shells({
	c: "c;b%;<!><!><!>",
	c0: [[
		[],
		[],
		["b>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`],
	c2: [[
		[],
		[],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template)}`]
});
var template_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1), $ui__input_shop = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1), $cg__input_shop = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.shop) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_label << 1);
			const $childScope = _peek_scope_id($scope1_id, "b", 0);
			$Shop_withLoadAssets({ label: input.label });
			_patch_child_end();
			$cg__input_label && _patch_render($scope1_id, "c1");
			_scope($scope1_id, {
				_: $wi__input_label && _scope_with_id($scope0_id),
				b: _existing_scope($childScope)
			});
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_set_scope_reason($uf__input_label << 1);
			const $childScope2 = _peek_scope_id($scope2_id, "b", 0);
			$Blog_withLoadAssets({ label: input.label });
			_patch_child_end();
			$cg__input_label && _patch_render($scope2_id, "c3");
			_scope($scope2_id, {
				_: $wi__input_label && _scope_with_id($scope0_id),
				b: _existing_scope($childScope2)
			});
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["c0", "c2"], $scope0_reason, 0);
	$fg__input_label && $cg__input_shop && _patch_render($scope0_id, "c1", "e");
	$fg__input_label && $cg__input_shop && _patch_render($scope0_id, "c3", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_shop || _unfilled_if($scope0_reason, 1)) && input.label }) || $fg__input_label && $ui__input_shop && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
}, 1);
