// shop.marko
const $template$2 = "<!><html lang=en><head><title>Shop</title></head><body><p> </p></body></html>";
const $walks$2 = "bDbE n";
const $setup$2 = [["_"]];
_shells({ "__tests__/shop.marko": "__tests__/shop.marko _," });
var shop_default = _template("__tests__/shop.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<!doctype html><html lang=en><head><title>Shop</title>${_flush_head()}</head><body><p>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`), _trailers("</body></html>");
	_scope($scope0_id, {}, "__tests__/shop.marko", 0);
}, 1);

// blog.marko
const $template$1 = "<!><html lang=fr><head><title>Blog</title></head><body><p> </p></body></html>";
const $walks$1 = "bDbE n";
const $setup$1 = [["_"]];
_shells({ "__tests__/blog.marko": "__tests__/blog.marko _," });
var blog_default = _template("__tests__/blog.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<!doctype html><html lang=fr><head><title>Blog</title>${_flush_head()}</head><body><p>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`), _trailers("</body></html>");
	_scope($scope0_id, {}, "__tests__/blog.marko", 0);
}, 1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $Shop_withLoadAssets = withLoadAssets(() => shop_default, "__tests__/shop.marko", flush, "ready:__tests__/shop.marko");
const $Blog_withLoadAssets = withLoadAssets(() => blog_default, "__tests__/blog.marko", flush, "ready:__tests__/blog.marko");
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/1>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$2)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$2)}`],
	"__tests__/template.marko/shell#2": [[
		[],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1), $ui__input_shop = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1), $cg__input_shop = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.shop) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_label << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
			$Shop_withLoadAssets({ label: input.label });
			_patch_child_end();
			$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#1");
			_scope($scope1_id, {
				_: $wi__input_label && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope)
			}, "__tests__/template.marko", "4:2");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_set_scope_reason($uf__input_label << 1);
			const $childScope2 = _peek_scope_id($scope2_id, "#childScope/1", 0);
			$Blog_withLoadAssets({ label: input.label });
			_patch_child_end();
			$cg__input_label && _patch_render($scope2_id, "__tests__/template.marko/setup/input_label#3");
			_scope($scope2_id, {
				_: $wi__input_label && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope2)
			}, "__tests__/template.marko", "7:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#0", "__tests__/template.marko/shell#2"], $scope0_reason, 0);
	$fg__input_label && $cg__input_shop && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#1", "input_label");
	$fg__input_label && $cg__input_shop && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#3", "input_label");
	_scope($scope0_id, { input_label: _write_if($scope0_reason, 0) && ($ui__input_shop || _unfilled_if($scope0_reason, 1)) && input.label }, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || $fg__input_label && $ui__input_shop && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
}, 1);
