// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content__thread = /*@__PURE__*/ _const("thread", ($scope) => _attr_input_value_default($scope, "#input/0", $scope.thread));
const $await_content__$params = $await_content__thread;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<form method=POST action=/send><input name=msg></form>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup = $await_content;
const $input_thread = $await_promise;
const $input = ($scope, input) => $input_thread($scope, input.thread);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
