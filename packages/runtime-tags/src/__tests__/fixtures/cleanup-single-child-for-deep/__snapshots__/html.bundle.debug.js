// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_name = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<div>${_text_mark($scope0_id, "#text/0", input.name, $wg__input_name)}</div>`);
	_script($scope0_id, "__tests__/tags/child.marko/effect/name+write#0", $wg__input_name);
	_scope($scope0_id, {
		name: input.name,
		write: input.write
	}, "__tests__/tags/child.marko", 0, {
		name: "1:9",
		write: "1:15"
	});
	$wg__input_name || _resume_branch($scope0_id);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let items = [
		1,
		2,
		3
	];
	const write = _resume_scoped(function(msg) {
		((el) => el())(_el_read_error).innerHTML += "\n" + msg;
	}, "__tests__/template.marko/fn/$write#0", $scope0_id);
	_html(`<button>Toggle</button>${_el_mark($scope0_id, "#button/0")}<div></div>${_el_mark($scope0_id, "#div/1")}`);
	_for_of(items, (outerItem) => {
		const $scope1_id = _scope_id();
		_html("<div>");
		_set_scope_reason(2);
		const $childScope = _peek_scope_id();
		child_default({
			write,
			name: `${outerItem}`
		});
		_for_of(items, (middleItem) => {
			const $scope2_id = _scope_id();
			_html("<div>");
			_set_scope_reason(2);
			const $childScope2 = _peek_scope_id();
			child_default({
				write,
				name: `${outerItem}.${middleItem}`
			});
			_html("</div>");
			_scope($scope2_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", "10:6");
		}, 0, $scope1_id, "#text/1", 1, 1, 0, 0, 1);
		_html("</div>");
		_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "7:2");
	}, 0, $scope0_id, "#text/2", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		items,
		write
	}, "__tests__/template.marko", 0, {
		items: "1:6",
		write: "5:8"
	});
}, 1);
