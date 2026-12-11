// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><div id=out></div><!></main></body></html>";
const $walks = "DbEb%n";
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _portal_on($scope, 0, document.body, "click", function() {
	const out = document.getElementById("out");
	out.dataset.hits = String(+(out.dataset.hits || 0) + 1);
}));
const $placeholder_content__setup = $placeholder_content__setup__script;
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<span>loading</span>", 0, $placeholder_content__setup);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("ready", 1));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
