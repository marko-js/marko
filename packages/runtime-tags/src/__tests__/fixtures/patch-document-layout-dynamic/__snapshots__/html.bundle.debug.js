// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2 _,",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 _,",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_label__OR__input_shop = _write_if($scope0_reason, 0), $ui__input_shop = _unfilled_if($scope0_reason, 2), $cg__input_shop = _client_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const Shop = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<html lang=en><head><title>Shop</title>${_flush_head()}</head><body><p>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}</p>`), _trailers("</body></html>");
		$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_label#1");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: $wi__input_label__OR__input_shop && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#1", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id) };
	const Blog = { content: _content_resume("__tests__/template.marko/content#2", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<html lang=fr><head><title>Blog</title>${_flush_head()}</head><body><p>${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}</p>`), _trailers("</body></html>");
		$cg__input_label && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_label#3");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {
			_: $wi__input_label__OR__input_shop && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_label/8": $wi__input_label && 1
		}, "__tests__/template.marko", "7:2"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#3", $wg__input_label);
		$wg__input_label || _resume_branch($scope2_id);
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.shop ? Shop : Blog, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	$ui__input_shop && _patch_write($scope0_id, "PatchWrite:Shop", Shop, 1);
	$ui__input_shop && _patch_write($scope0_id, "PatchWrite:Blog", Blog, 1);
	$cg__input_shop && _patch_render($scope0_id, "__tests__/template.marko/setup/input_shop+Shop+Blog#4");
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 2) && ($ui__input_shop || _unfilled_if($scope0_reason, 1)) && input.label,
		Shop: $ui__input_shop && Shop,
		Blog: $ui__input_shop && Blog,
		"ClosureScopes:input_label/8": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		Shop: "1:9",
		Blog: "7:9"
	}) || _filled_guard($scope0_reason, 1) && $ui__input_shop && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && $cg__input_shop && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#5", "input_label");
}, 1);
