// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	let d = n;
	let seen = 0;
	const $actFn = _resume_scoped(function() {
		d = 5;
		d = 6;
		seen = d;
		return new Promise((resolve) => globalThis.settle = resolve);
	}, "__tests__/template.marko_0/actFn2", $scope0_id);
	let [act] = _action($scope0_id, "__tests__/template.marko_0_$pattern#9/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", d)} ${_text_mark($scope0_id, "#text/1", seen, 2)}</p><button>act</button>${_el_mark($scope0_id, "#button/2")}<button>source</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_act#10");
	_scope($scope0_id, {
		n,
		d,
		$actFn,
		act
	}, "__tests__/template.marko", 0, {
		n: "1:6",
		d: "2:8",
		$actFn: 0,
		act: "4:10"
	});
}, 1);
