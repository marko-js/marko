// child.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content = /*@__PURE__*/ _await_content("#text/0", "done");
const $await_promise = /*@__PURE__*/ _await_promise("#text/0");
function $setup$1($scope) {
	$await_content($scope);
	$await_promise($scope, Promise.resolve());
}
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template$1, "b%c", $setup$1);

// template.marko
const $template = "<!><!>";
const $walks = "c";
_shared_ready("__tests__/template.marko_0_#shared#0/shared");
const $shared_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $shared_content__setup = ($scope) => $shared_content__dynamicTag($scope, [child_default].at(0));
const $shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/template.marko_0_#shared#0/shared", 0, "<!><!><!>", "b%", $shared_content__setup);
const $setup = $shared;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "c", $setup);
