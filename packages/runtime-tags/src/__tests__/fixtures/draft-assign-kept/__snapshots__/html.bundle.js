// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	let d = n % 2;
	_html(`<p>${_text_mark($scope0_id, "a", d)}</p><button>assign</button>${_el_mark($scope0_id, "b")}<button>source</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		d: n,
		e: d
	});
}, 1);
