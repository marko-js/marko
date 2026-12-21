// styles.css.ts
const box = "box";
const item = "item";
const on = "on";
const tone = { warn: "warn" };

// template.marko
const $template = /*@__PURE__*/ (() => `<button>toggle</button><div class="${"box"}"></div><div class="${item}"></div><div class="${item}"></div><div></div><div></div><!><!>`)();
const $walks = " c b b b b%c";
const $class = _attr_class("box");
const $class2 = [_attr_class(item), _attr_class(`${item} ${"on"}`)];
const $class3 = _attr_class(item);
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": `__tests__/template.marko !__tests__/template.marko/effect#0; c b b b b%;${(() => `<button>toggle</button><div class="${"box"}"></div><div class="${item}"></div><div class="${item}"></div><div></div><div></div><!><!>`)()}`,
	"__tests__/template.marko/shell#2": `__tests__/template.marko/shell#2,${/*@__PURE__*/ (() => `<span class="${item}"></span>`)()}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_lit = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let on$1 = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}<div${$class}></div><div${$class2[on$1 ? 1 : 0]}></div>${_el_mark($scope0_id, "#div/1")}<div${_attr_class_items(item, { ["on"]: input.lit }, $scope0_id, "#div/2", $scope0_reason, 0)}></div>${_el_mark($scope0_id, "#div/2", $wg__input_lit)}<div${_attr_class_items("", { ["on"]: input.lit }, $scope0_id, "#div/3", $scope0_reason, 0)}></div>${_el_mark($scope0_id, "#div/3", $wg__input_lit)}<div${_attr_class(input.lit ? "on" : "box", $scope0_id, "#div/4", $scope0_reason, 0)}></div>${_el_mark($scope0_id, "#div/4", $wg__input_lit)}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<span${$class3}></span>`);
			_write_if($scope0_reason, 1) && _scope($scope1_id, {}, "__tests__/template.marko", "9:2");
			return 0;
		}
	}, $scope0_id, "#text/5", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/on#1", on$1);
	_scope($scope0_id, { on: on$1 }, "__tests__/template.marko", 0, { on: "2:6" });
}, 1);
