// template.marko
const $template = "<div id=list></div><!><button id=add>Add</button><button id=drop>Drop</button>";
const $walks = "b%b b b";
function $portal_cleanup($scope) {
	const el = _portal_query("#list");
	if (el) {
		const $mask = $scope["Portal:1"];
		if ($mask) {
			if ($mask & 1) el.removeAttribute("data-first");
			$scope["Portal:1"] = 0;
		}
		_portal_class_cleanup($scope, 0, el);
	}
}
_script("__tests__/template.marko_1_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $portal_content__item_name = /*@__PURE__*/ _closure_get("item_name/6", ($scope) => _text($scope["#text/0"], $scope._.item_name), 0, "__tests__/template.marko_2_item_name#1:5/subscribe");
const $portal_content__setup = $portal_content__item_name;
const $for_content__portal = /*@__PURE__*/ _portal("#portal/1", "<div class=row> </div>", "D ", $portal_content__setup);
const $for_content__setup = ($scope) => {
	_portal_cleanup($scope, $portal_cleanup);
	_portal_with($scope, "#list", (el) => $for_content__portal($scope, el), 1);
	_portal_with($scope, "#list", (el) => _portal_attr($scope, 1, 1, el, "data-first", $scope["#LoopKey"] === 1 && "yes"));
	_portal_with($scope, "#list", (el) => _portal_class($scope, 0, el, `item-${$scope["#LoopKey"]}`));
};
const $for_content__$params = ($scope, item) => $for_content__item_name($scope, item?.name);
const $for_content__item_name__closure = /*@__PURE__*/ _closure($portal_content__item_name);
const $for_content__item_name = /*@__PURE__*/ _const("item_name", $for_content__item_name__closure);
const $for = /*@__PURE__*/ _for_of("#text/0", 0, 0, $for_content__setup, $for_content__$params);
const $items = /*@__PURE__*/ _let("items/3", ($scope) => $for($scope, [$scope.items, (i) => i.id]));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$items($scope, [...$scope.items, {
			id: 3,
			name: "Three"
		}]);
	});
	_on($scope["#button/2"], "click", function() {
		$items($scope, $scope.items.slice(1));
	});
});
function $setup($scope) {
	$items($scope, [{
		id: 1,
		name: "One"
	}, {
		id: 2,
		name: "Two"
	}]);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
