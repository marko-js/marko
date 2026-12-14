// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main></main></body></html>";
const $walks = "b";
const $portal_content__portal = /*@__PURE__*/ _portal("<meta name=portal-meta content=1>");
const $portal_content__setup = ($scope) => _portal_commit($scope, () => $portal_content__portal($scope, document.head));
const $portal = /*@__PURE__*/ _portal("<div class=outer><p>inner</p></div>", 0, $portal_content__setup);
function $setup($scope) {
	$portal($scope, document.body);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);
