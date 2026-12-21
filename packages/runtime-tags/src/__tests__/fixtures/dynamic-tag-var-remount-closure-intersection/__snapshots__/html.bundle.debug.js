// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	const $return = {
		n,
		inc: _resume_scoped(function() {
			n++;
		}, "__tests__/tags/child.marko/fn/$_return#0", $scope0_id)
	};
	_scope($scope0_id, { n }, "__tests__/tags/child.marko", 0, { n: "1:6" });
	_resume_branch($scope0_id);
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let $rendered;
	let b = 0;
	let Tag = child_default;
	let items = [1, 2];
	const $Tag_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "#text/0", Tag, {}, 0, 0, 1, 1);
	_var($scope0_id, "#scopeOffset/1", $Tag_scope, "__tests__/template.marko/var/v#0");
	const c = (v ? v.n : 0) + b;
	_for_of(items, (item) => {
		const $scope1_id = _scope_id();
		$rendered = 1;
		let m = 0;
		_html(`<button${_attr_class("row" + item)}>${_text_mark($scope1_id, "#text/1", m + ":" + c)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#2");
		_scope($scope1_id, {
			m,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "7:2", { m: "8:8" });
	}, 0, $scope0_id, "#text/2", 1, 0, 0, 0, 1);
	_html(`<button class=toggle></button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		b,
		Tag,
		v,
		c: $rendered && c
	}, "__tests__/template.marko", 0, {
		b: "2:6",
		Tag: "3:6",
		v: "5:9",
		c: "6:8"
	});
}, 1);
