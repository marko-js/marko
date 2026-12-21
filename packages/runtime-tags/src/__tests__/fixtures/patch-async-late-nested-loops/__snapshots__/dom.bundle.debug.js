// template.marko
const $template = "<main><!><button>interactive</button></main>";
const $walks = "D%b l";
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<b> </b>", "D ", 0, $catch_content__$params);
const $await_content__setup = ($scope) => _text($scope["#text/0"], $scope._._._["#LoopKey"]);
const $await_content__$params = ($scope, v) => _text($scope["#text/1"], v);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em><!>.<!></em>", "D%c%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__item_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/item_promise#1", "item_promise/4", ($scope) => $try_content__await_promise($scope, $scope._.item_promise));
const $try_content__setup = ($scope) => {
	$try_content__item_promise($scope);
	$await_content($scope);
};
const $for_content2__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $for_content2__setup = $for_content2__try;
const $for_content2__$params = ($scope, item) => $for_content2__item_promise($scope, item?.promise);
const $for_content2__item_promise__closure = /*@__PURE__*/ _closure($try_content__item_promise);
const $for_content2__item_promise = /*@__PURE__*/ _const("item_promise", $for_content2__item_promise__closure);
const $for_content__for = /*@__PURE__*/ _for_of_unkeyed("#section/0", "<!><!><!>", "b%", $for_content2__setup, $for_content2__$params);
const $for_content__$params = ($scope, group) => $for_content__for($scope, [group?.items]);
const $for = /*@__PURE__*/ _for_of("#text/0", "<section></section>", " ", 0, $for_content__$params);
const $input_groups = ($scope, input_groups) => $for($scope, [input_groups, "id"]);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_groups($scope, input.groups);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
