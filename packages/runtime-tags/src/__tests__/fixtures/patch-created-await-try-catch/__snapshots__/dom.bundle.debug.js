// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
let renders = 0;
function load() {
	renders++;
	return renders === 2 || renders === 3 ? rejectAfter(new Error("boom")) : resolveAfter("done");
}
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko_4*content", "<b> </b>", "D ", 0, $catch_content__$params);
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "<em>loading</em>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, load());
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content, $catch_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
