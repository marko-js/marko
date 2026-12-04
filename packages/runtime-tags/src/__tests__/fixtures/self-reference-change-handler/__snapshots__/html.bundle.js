// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let a = input.x;
	_html(`<p>${_text_mark($scope0_id, "a", a)}</p><button class=set>set</button>${_el_mark($scope0_id, "b")}<button class=x>x</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		h: a,
		i: _resume_scoped(function(next) {
			console.log("change", next, a);
		}, "a0", $scope0_id) || void 0
	});
}, 1);
