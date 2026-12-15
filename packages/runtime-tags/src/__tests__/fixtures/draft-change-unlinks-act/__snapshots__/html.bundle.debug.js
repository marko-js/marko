// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	let d = `source ${n}`;
	const $goFn = _resume_scoped(function() {
		d = "guess";
		return new Promise((resolve) => globalThis.settle = resolve);
	}, "__tests__/template.marko_0/goFn2", $scope0_id);
	let [go] = _action($scope0_id, "__tests__/template.marko_0_$pattern#8/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", d)}</p><button>go</button>${_el_mark($scope0_id, "#button/1")}<button>type</button>${_el_mark($scope0_id, "#button/2")}<button>source</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_go#9");
	_scope($scope0_id, {
		n,
		d,
		$goFn,
		go
	}, "__tests__/template.marko", 0, {
		n: "1:6",
		d: "2:8",
		$goFn: 0,
		go: "3:10"
	});
}, 1);
