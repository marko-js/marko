// template.marko
const $for_content2__$params = ($scope, post) => _text($scope.a, post?.title);
const $for_content__$params = ($scope, post) => _text($scope.a, post?.title);
const $box_content__for = /*@__PURE__*/ _for_of(0, "<b> </b>", "D ", 0, $for_content2__$params);
const $box_content__input_posts = /*@__PURE__*/ _closure_get_setup("a3", 10, ($scope) => $box_content__for($scope, [$scope._.e, "id"]), 0, "a5", 1);
const $box_content = /*@__PURE__*/ _content$1("a2", "<!><!><!>", "b%", $box_content__input_posts);
_content_closures_resume($box_content);
const $Posts_content__for = /*@__PURE__*/ _for_of(0, "<p> </p>", "D ", 0, $for_content__$params);
const $Posts_content__input_posts = /*@__PURE__*/ _closure_get_setup("a1", 10, ($scope) => $Posts_content__for($scope, [$scope._.e, "id"]), 0, "a5", 0);
const $Posts_content = /*@__PURE__*/ _content$1("a0", "<!><!><!>", "b%", $Posts_content__input_posts);
_content_closures_resume($Posts_content);
