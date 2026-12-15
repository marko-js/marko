// template.marko
var template_default = _template("a", (input) => {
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
	}, "a0", $scope0_id);
	let [act] = _action($scope0_id, "a1");
	_html(`<p>${_text_mark($scope0_id, "a", d)} ${_text_mark($scope0_id, "b", seen, 2)}</p><button>act</button>${_el_mark($scope0_id, "c")}<button>source</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a2");
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		e: n,
		f: d,
		i: $actFn,
		k: act
	});
}, 1);
