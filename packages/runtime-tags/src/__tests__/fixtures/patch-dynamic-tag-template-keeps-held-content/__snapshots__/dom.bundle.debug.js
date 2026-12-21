// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_as($scope["#childScope/0"], keep_default);
}
const $input_listed = ($scope, input_listed) => $input_listed$1($scope["#childScope/0"], input_listed);
const $input_mapped = ($scope, input_mapped) => $input_mapped$1($scope["#childScope/0"], input_mapped);
const $input_key = ($scope, input_key) => $input_key$1($scope["#childScope/0"], input_key);
const $input_unique = ($scope, input_unique) => $input_unique$1($scope["#childScope/0"], input_unique);
const $input_bare = ($scope, input_bare) => $input_bare$1($scope["#childScope/0"], input_bare);
const $input_got = ($scope, input_got) => $input_got$1($scope["#childScope/0"], input_got);
const $input_first = ($scope, input_first) => $input_first$1($scope["#childScope/0"], input_first);
const $input_second = ($scope, input_second) => $input_second$1($scope["#childScope/0"], input_second);
const $input = ($scope, input) => {
	$input_listed($scope, input.listed);
	$input_mapped($scope, input.mapped);
	$input_key($scope, input.key);
	$input_unique($scope, input.unique);
	$input_bare($scope, input.bare);
	$input_got($scope, input.got);
	$input_first($scope, input.first);
	$input_second($scope, input.second);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/keep.marko
const $template$1 = "<button>toggle</button><!><!>";
const $walks$1 = " b%c";
const $for_content6__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content6__$params = ($scope, item) => $for_content6__dynamicTag($scope, item);
const $for_content5__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content5__$params = ($scope, $_, body) => $for_content5__dynamicTag($scope, body);
const $for_content4__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content4__$params = ($scope, $_, body) => $for_content4__dynamicTag($scope, body);
const $for_content3__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content3__$params = ($scope, body) => $for_content3__dynamicTag($scope, body);
const $for_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content2__dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/1");
const $for_content2__$params = ($scope, $temp) => {
	$for_content2__dynamicTag($scope, $temp[0]);
	$for_content2__dynamicTag2($scope, $temp[1]);
};
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__$params = ($scope, body) => $for_content__dynamicTag($scope, body);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", 0, $for_content__$params);
const $if_content__input_list = /*@__PURE__*/ _register("__tests__/tags/keep.marko/setup/input_list#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__for($scope, [$scope._.input_list])));
const $if_content__setup = ($scope) => {
	$if_content__input_list._($scope);
	$if_content__input_map._($scope);
	$if_content__input_set._($scope);
	$if_content__input_bare._($scope);
	$if_content__input_got._($scope);
	$if_content__input_item._($scope);
};
const $if_content__for2 = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<!><!><!><!>", "b%b%", 0, $for_content2__$params);
const $if_content__input_map = /*@__PURE__*/ _register("__tests__/tags/keep.marko/setup/input_map#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__for2($scope, [$scope._.input_map])));
const $if_content__for3 = /*@__PURE__*/ _for_of_unkeyed("#text/2", "<!><!><!>", "b%", 0, $for_content3__$params);
const $if_content__input_set = /*@__PURE__*/ _register("__tests__/tags/keep.marko/setup/input_set#4", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__for3($scope, [$scope._.input_set])));
const $if_content__for4 = /*@__PURE__*/ _for_in("#text/3", "<!><!><!>", "b%", 0, $for_content4__$params);
const $if_content__input_bare = /*@__PURE__*/ _register("__tests__/tags/keep.marko/setup/input_bare#5", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__for4($scope, [$scope._.input_bare])));
const $if_content__for5 = /*@__PURE__*/ _for_in("#text/4", "<!><!><!>", "b%", 0, $for_content5__$params);
const $if_content__input_got = /*@__PURE__*/ _register("__tests__/tags/keep.marko/setup/input_got#6", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__for5($scope, [$scope._.input_got])));
const $if_content__for6 = /*@__PURE__*/ _for_of_unkeyed("#text/5", "<!><!><!>", "b%", 0, $for_content6__$params);
const $if_content__input_item = /*@__PURE__*/ _register("__tests__/tags/keep.marko/setup/input_item#7", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__for6($scope, [$scope._.input_item])));
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!><!><!><!><!><!>", "b%b%b%b%b%b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/keep.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/10", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/keep.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => {
	$input_list($scope, input.list);
	$input_map($scope, input.map);
	$input_set($scope, input.set);
	$input_bare$1($scope, input.bare);
	$input_got$1($scope, input.got);
	$input_item($scope, input.item);
};
const $input_list = /*@__PURE__*/ _const("input_list", $if_content__input_list);
const $input_map = /*@__PURE__*/ _const("input_map", $if_content__input_map);
const $input_set = /*@__PURE__*/ _const("input_set", $if_content__input_set);
const $input_bare$1 = /*@__PURE__*/ _const("input_bare", $if_content__input_bare);
const $input_got$1 = /*@__PURE__*/ _const("input_got", $if_content__input_got);
const $input_item = /*@__PURE__*/ _const("input_item", $if_content__input_item);
var keep_default = /*@__PURE__*/ _template("__tests__/tags/keep.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/wrap.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $item_content2__input_second = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_second#15", "input_second/26", ($scope) => _text($scope["#text/0"], $scope._.input_second), 0, "__tests__/tags/wrap.marko/subscribers/input_second#24", 0);
const $item_content2__setup = $item_content2__input_second;
const $item_content2 = /*@__PURE__*/ _content("__tests__/tags/wrap.marko/content#14", "<b> </b>", "D ", $item_content2__setup);
_content_closures_resume($item_content2);
const $item_content__input_first = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_first#13", "input_first/25", ($scope) => _text($scope["#text/0"], $scope._.input_first), 0, "__tests__/tags/wrap.marko/subscribers/input_first#23", 0);
const $item_content__setup = $item_content__input_first;
const $item_content = /*@__PURE__*/ _content("__tests__/tags/wrap.marko/content#12", "<b> </b>", "D ", $item_content__setup);
_content_closures_resume($item_content);
const $Got_content__input_got = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_got#11", "input_got/24", ($scope) => _text($scope["#text/0"], $scope._.input_got), 0, "__tests__/tags/wrap.marko/subscribers/input_got#22", 0);
const $Got_content__setup = $Got_content__input_got;
const $Got_content = /*@__PURE__*/ _content("__tests__/tags/wrap.marko/content#10", "<b> </b>", "D ", $Got_content__setup);
_content_closures_resume($Got_content);
const $Bare_content__input_bare = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_bare#9", "input_bare/23", ($scope) => _text($scope["#text/0"], $scope._.input_bare), 0, "__tests__/tags/wrap.marko/subscribers/input_bare#21", 0);
const $Bare_content__setup = $Bare_content__input_bare;
const $Bare_content = /*@__PURE__*/ _content("__tests__/tags/wrap.marko/content#8", "<b> </b>", "D ", $Bare_content__setup);
_content_closures_resume($Bare_content);
const $Unique_content__input_unique = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_unique#7", "input_unique/22", ($scope) => _text($scope["#text/0"], $scope._.input_unique), 0, "__tests__/tags/wrap.marko/subscribers/input_unique#20", 0);
const $Unique_content__setup = $Unique_content__input_unique;
const $Unique_content = /*@__PURE__*/ _content("__tests__/tags/wrap.marko/content#6", "<b> </b>", "D ", $Unique_content__setup);
_content_closures_resume($Unique_content);
const $Key_content__input_key = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_key#5", "input_key/21", ($scope) => _text($scope["#text/0"], $scope._.input_key), 0, "__tests__/tags/wrap.marko/subscribers/input_key#19", 0);
const $Key_content__setup = $Key_content__input_key;
const $Key_content = /*@__PURE__*/ _content("__tests__/tags/wrap.marko/content#4", "<b> </b>", "D ", $Key_content__setup);
_content_closures_resume($Key_content);
const $Mapped_content__input_mapped = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_mapped#3", "input_mapped/20", ($scope) => _text($scope["#text/0"], $scope._.input_mapped), 0, "__tests__/tags/wrap.marko/subscribers/input_mapped#18", 0);
const $Mapped_content__setup = $Mapped_content__input_mapped;
const $Mapped_content = /*@__PURE__*/ _content("__tests__/tags/wrap.marko/content#2", "<b> </b>", "D ", $Mapped_content__setup);
_content_closures_resume($Mapped_content);
const $Listed_content__input_listed = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_listed#1", "input_listed/19", ($scope) => _text($scope["#text/0"], $scope._.input_listed), 0, "__tests__/tags/wrap.marko/subscribers/input_listed#17", 0);
const $Listed_content__setup = $Listed_content__input_listed;
const $Listed_content = /*@__PURE__*/ _content("__tests__/tags/wrap.marko/content#0", "<b> </b>", "D ", $Listed_content__setup);
_content_closures_resume($Listed_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_as__OR__Listed__OR__Mapped__OR__Key__OR__Unique__OR__Bare__OR__Got = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_as+Listed+Mapped+Key+Unique+Bare+Got#16", 18, ($scope) => $dynamicTag($scope, $scope.input_as, ($_) => ({
	list: [$scope.Listed],
	map: new Map([[$scope.Key, $scope.Mapped]]),
	set: new Set([$scope.Unique]),
	bare: Object.assign(Object.create(null), { body: $scope.Bare }),
	got: { get body() {
		return $scope.Got;
	} },
	item: attrTags(attrTag({ content: $item_content($scope) }), { content: $item_content2($scope) })
})), 6);
const $Listed = /*@__PURE__*/ _const("Listed", $input_as__OR__Listed__OR__Mapped__OR__Key__OR__Unique__OR__Bare__OR__Got);
const $Mapped = /*@__PURE__*/ _const("Mapped", $input_as__OR__Listed__OR__Mapped__OR__Key__OR__Unique__OR__Bare__OR__Got);
const $Key = /*@__PURE__*/ _const("Key", $input_as__OR__Listed__OR__Mapped__OR__Key__OR__Unique__OR__Bare__OR__Got);
const $Unique = /*@__PURE__*/ _const("Unique", $input_as__OR__Listed__OR__Mapped__OR__Key__OR__Unique__OR__Bare__OR__Got);
const $Bare = /*@__PURE__*/ _const("Bare", $input_as__OR__Listed__OR__Mapped__OR__Key__OR__Unique__OR__Bare__OR__Got);
const $Got = /*@__PURE__*/ _const("Got", $input_as__OR__Listed__OR__Mapped__OR__Key__OR__Unique__OR__Bare__OR__Got);
function $setup($scope) {
	$Listed($scope, { content: $Listed_content($scope) });
	$Mapped($scope, { content: $Mapped_content($scope) });
	$Key($scope, { content: $Key_content($scope) });
	$Unique($scope, { content: $Unique_content($scope) });
	$Bare($scope, { content: $Bare_content($scope) });
	$Got($scope, { content: $Got_content($scope) });
}
const $input_as = /*@__PURE__*/ _const("input_as", $input_as__OR__Listed__OR__Mapped__OR__Key__OR__Unique__OR__Bare__OR__Got);
const $input = ($scope, input) => {
	$input_listed($scope, input.listed);
	$input_mapped($scope, input.mapped);
	$input_key($scope, input.key);
	$input_unique($scope, input.unique);
	$input_bare($scope, input.bare);
	$input_got($scope, input.got);
	$input_as($scope, input.as);
	$input_first($scope, input.first);
	$input_second($scope, input.second);
};
const $input_listed__closure = /*@__PURE__*/ _closure($Listed_content__input_listed);
const $input_listed = /*@__PURE__*/ _const("input_listed", $input_listed__closure);
const $input_mapped__closure = /*@__PURE__*/ _closure($Mapped_content__input_mapped);
const $input_mapped = /*@__PURE__*/ _const("input_mapped", $input_mapped__closure);
const $input_key__closure = /*@__PURE__*/ _closure($Key_content__input_key);
const $input_key = /*@__PURE__*/ _const("input_key", $input_key__closure);
const $input_unique__closure = /*@__PURE__*/ _closure($Unique_content__input_unique);
const $input_unique = /*@__PURE__*/ _const("input_unique", $input_unique__closure);
const $input_bare__closure = /*@__PURE__*/ _closure($Bare_content__input_bare);
const $input_bare = /*@__PURE__*/ _const("input_bare", $input_bare__closure);
const $input_got__closure = /*@__PURE__*/ _closure($Got_content__input_got);
const $input_got = /*@__PURE__*/ _const("input_got", $input_got__closure);
const $input_first__closure = /*@__PURE__*/ _closure($item_content__input_first);
const $input_first = /*@__PURE__*/ _const("input_first", $input_first__closure);
const $input_second__closure = /*@__PURE__*/ _closure($item_content2__input_second);
const $input_second = /*@__PURE__*/ _const("input_second", $input_second__closure);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template, "b%c", $setup, $input);
