// template.marko
const $template = "<div></div><!><div></div>";
const $walks = " b%b b";
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#2", " ", " ", 0, $catch_content__$params);
const $try_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _debug_el_read($scope._["#div/0"]).textContent = "This shouldn't happen");
const $try_content__setup = ($scope) => {
	_text($scope["#text/0"], (() => {
		throw new Error("ERROR!");
	})());
	$try_content__setup__script($scope);
};
const $try = /*@__PURE__*/ _try("#text/1", " ", " ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _debug_el_read($scope["#div/2"]).textContent = "This is good");
function $setup($scope) {
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
