// styles.css.ts
const box = "box";
const item = "item";
const on = "on";

// template.marko
const $class = _attr_class("box");
const $class2 = [_attr_class(item), _attr_class(`${item} ${"on"}`)];
const $class3 = _attr_class(item);
_shells({
	a: `a !a1; c b b b b%;${(() => `<button>toggle</button><div class="${"box"}"></div><div class="${item}"></div><div class="${item}"></div><div></div><div></div><!><!>`)()}`,
	a0: `a0,${/*@__PURE__*/ (() => `<span class="${item}"></span>`)()}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_lit = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let on$1 = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}<div${$class}></div><div${$class2[0]}></div>${_el_mark($scope0_id, "b")}<div${_attr_class_items(item, { ["on"]: input.lit }, $scope0_id, "c", $scope0_reason, 0)}></div>${_el_mark($scope0_id, "c", $wg__input_lit)}<div${_attr_class_items("", { ["on"]: input.lit }, $scope0_id, "d", $scope0_reason, 0)}></div>${_el_mark($scope0_id, "d", $wg__input_lit)}<div${_attr_class(input.lit ? "on" : "box", $scope0_id, "e", $scope0_reason, 0)}></div>${_el_mark($scope0_id, "e", $wg__input_lit)}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<span${$class3}></span>`);
			_write_if($scope0_reason, 1) && _scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "f", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a0"], $scope0_reason, 1);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", on$1);
	_scope($scope0_id, { k: on$1 });
}, 1);
