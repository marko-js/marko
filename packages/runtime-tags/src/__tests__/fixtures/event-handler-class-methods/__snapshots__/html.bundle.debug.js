// template.marko
var Helper = class Helper {
	static go() {
		Helper.count = (Helper.count || 0) + 1;
	}
};
function $obj() {}
_resume("__tests__/template.marko/fn/$obj#0", $obj);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const obj = { go: $obj };
	let n = 1;
	_html(`<button id=a>a ${_text_mark($scope0_id, "#text/1", n, 2)}</button>${_el_mark($scope0_id, "#button/0")}<button id=b>b</button>${_el_mark($scope0_id, "#button/2")}<button id=c>c</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_script($scope0_id, "__tests__/template.marko/effect/obj_go#2");
	_scope($scope0_id, {
		obj_go: obj.go,
		n
	}, "__tests__/template.marko", 0, {
		obj_go: ["obj.go", "6:8"],
		n: "7:6"
	});
}, 1);
